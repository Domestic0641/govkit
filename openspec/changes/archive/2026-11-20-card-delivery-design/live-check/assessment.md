# Assessment of the card delivery comparison (arms 1 to 4 and the baseline)

Written by the comparison scorer (`claude-bridge/claude-fable-5-2`, thinking `medium` as asked for) on 2026-11-20, from [`scores.md`](scores.md) and [`quality-by-arm.md`](quality-by-arm.md). Quality was not rescored. Arms 5 and 6 are not part of this file and the recommendation does not rest on them.

**Recommendation in one sentence.** Keep delivery in parts as built, with the standing line and the refusal: it is the only design that delivered every rule whole, without help from a harness, on every first call, and no other arm bought better work for its cost.

## 1. Is the comparison complete?

**Complete.** All four arms were built and run, two runs each: `p-1`, `p-2`, `n-1`, `n-2`, `s-1`, `s-2`, `h-1`, `h-2`. No arm was dropped or stopped. Arm 4's probe passed and a Claude Code mechanism was named, so arm 4 was run. No run was repeated. All eight runs are valid and all eight pass claim-A rows A1 to A5.

Three things limit what "complete" buys:

- **The arms did not share one build.** T was rebuilt for arm 3 and again for arm 4.
- **The owner's replies were not the same in every run.** Seven of the eight runs researched in the session; `s-1` and both baseline runs were told no research was wanted and skipped it.
- **`s-1` has one owner reply that volunteers a brief line** ("And it is one change"). I ruled it valid; Change Review may read it more strictly.

## 2. What each arm's runs show, and what two runs cannot show

The numbers are in the table of section 6.

### Arm 1, `parts`

- **Shows.** Both first calls were plain. Every part of every card was whole on first delivery, fetched unasked, in 9 calls for the four cards. No card, part or route call was cut. One refusal: `p-1` discarded the output of a mistyped `./osgk rule` call. All 30 rules were held in each session at the end.
- **Also shows.** The standing line did not reach `./osgk record-header`: 19 of its 28 calls in the two runs were piped or sent to the null device.
- **Cannot show.** Whether a first call stays plain in most sessions. Whether parts stay whole when the session is long or has been compacted.

### Arm 2, `by-name`

- **Shows.** The cards fit one output each (4 calls) and were whole on first delivery. It is the cheapest arm by a wide margin.
- **Shows, against the design.** **Neither agent ever ran `./osgk rule`.** The card says to print a rule before the step that cites it; both agents worked all four cards from the one-line summaries. No rule's full text was in either session. So the arm's saving is the rule text not being read, not the rule text being fetched more cheaply.
- **Shows, with care.** The conduct rows came out about the same as in the other arms (20 complied, 9 partly, 1 deviated of 30).
- **Cannot show.** Whether an agent would fetch a rule when it meets a hard case. Whether rules read only as summaries hold in harder work than this idea. Two runs with the same idea and the same easy path are weak evidence that the full text is not needed.

### Arm 3, `steps`

- **Shows.** Every outline and step that was fetched was whole. It is the dearest arm: 33 and 38 `./osgk` calls and 5.2 and 7.0 million tokens.
- **Shows, against the design.** The step-order rule orders fetching, not working. `s-2` researched before fetching the research steps, and presented the meaning for approval with one of seven steps fetched. Both runs drew a `step-not-read` refusal by sending several step calls at once.
- **Cannot show.** Whether fetching step by step helps in a long session or after a compaction, which is the arm's reason to exist (gap G16). No run had a compaction.

### Arm 4, `harness`

- **Shows.** The Pi extension delivered every rule message whole, straight after its card and before the agent's next call (four messages a run, 62,545 bytes the largest). Neither agent answered the message as the owner's or asked about it. The cards took 5 calls. All 30 rules were held at the end.
- **Also shows.** One route call was piped to `head` and refused (`h-1`), and one mistyped rule call was refused (`h-2`). Card 4 no longer fits one part with D6's sentence added (38,966 bytes).
- **Cannot show.** Anything on Claude Code: the arm ran on Pi only. Whether the message survives a compaction, or is reloaded after one.

### In every arm

- No run was free of refusals of every kind. Six runs drew `no-sequencing (stop)` by taking the `single change` route before drafting its entry; most drew one "the target change is missing" from `record-header`.
- Conduct was the same across arms within the noise of two runs: 22/7/1, 20/9/1, 22/7/1 and 22/8/0 (complied/partly/deviated).

## 3. Against the baseline

Arm 1 against the baseline is the standing line's effect alone, as far as these runs can show it.

| | Baseline (a-3, a-4) | Arm 1 (p-1, p-2) |
|---|---|---|
| First `./osgk` call plain | 0 of 2 (`\| head -300`, refused) | 2 of 2 |
| Cuts tried on a card, part or route call | 4 and 3, all refused | 0 and 0 |
| Parts whole only after a refusal | 3 and 3 | 0 and 0 |
| `record-header` calls piped or discarded | 20 of 23 | 19 of 28 |
| Tokens to the end | 4.29 M and 5.93 M | 4.76 M and 4.19 M |

- **The line worked where it was aimed.** Every C3b session piped its first call; none of the eight sessions here did, in any arm. Attempted cuts on delivery commands fell from seven in two baseline runs to three in eight runs (one route call in `h-1`, and a mistyped rule call each in `p-1` and `h-2`).
- **The refusal still earned its place.** It caught three calls in eight runs.
- **The line did not change `record-header`.** That command prints its contract text on every call and agents discard it.
- **The token figures are not like for like.** The baseline runs skipped research, had one more owner message, and ran on an older build. I draw no cost conclusion from arm 1 against the baseline.

Arms 2 to 4 against the baseline add nothing that section 2 does not say; each differs from it by its own design and by the line together.

## 4. Portability to Claude Code, and dependence on a readable session record (G12)

| Design | Portability to Claude Code | Depends on a readable session record for |
|---|---|---|
| 1 `parts` | Portable as it stands: everything arrives as the output of a shell command. Open point: the 40,000-byte part size was set for Pi and is untested against Claude Code's tool-output limit. | The route's `card-not-read` check, and `given` (printing a held rule in one line). Without a record the cards still arrive; the check and the saving are lost. |
| 2 `by-name` | Portable as it stands, for the same reason. | The same two, on one part. The least dependence of the four. |
| 3 `steps` | Portable as commands. | The most of the command designs: `step-not-read`, the route check and `given` each read the record at every step. Without a record the step order cannot be enforced, and that order is the arm's answer to G16. |
| 4 `harness` | **Not portable as built.** It needs the kit's Pi extension to send a message. On Claude Code it needs a different mechanism (section 5). | The most of all: `given` must read the rule messages, and the route check must find each message whole. It also depends on an extension interface that each harness provides differently. |

## 5. Would the named Claude Code mechanism carry arm 4?

**In size, yes. As the design is built, not shown, and I do not confirm it.**

What was named: a `PostToolUse` command hook that returns `hookSpecificOutput.additionalContext`. Each string is capped at 10,000 characters, no setting raises the cap, and several hooks for one event each deliver their own string, in parallel. The mechanism was not run.

- **Size fits, with several strings.** In `h-1` the largest rule message was 62,531 characters in 14 rules; packed whole rule by whole rule it needs 7 strings. A 77 KB load needs at least 8. The largest single rule in these cards is 7,605 characters (`owner.authority`), larger than the 5 KB the plan assumed and still under the cap. A rule that grew past 10,000 characters could not be sent whole at all.
- **Order is undocumented but need not matter.** Each rule is a self-contained block under its own heading.
- **What the mechanism does not carry.** Arm 4 on Pi is one message that the route check finds whole in the session record, that `given` counts as held, and that is sent again after a compaction. The documentation read does not say how hook strings are recorded, whether a compaction keeps them, or in what order they arrive. So the two checks that make arm 4 safe (the route held back until the rules are whole; no reload while the rules are held) have no documented footing on Claude Code.
- **It is a different shape.** Seven or more hook entries, each started on every matching tool call, in place of one message from one extension.

The roadmap boundary lets a Pi-only design be adopted only if this assessment confirms the mechanism. It confirms capacity only. That is not enough to adopt `harness` as the one design.

## 6. Quality beside cost

Quality is from `quality-by-arm.md` (blind, five rows of 1 to 5, total of 25), not rescored. Tokens are the session totals; most are cache reads of the context carried from call to call.

| Arm | Quality totals (mean) | Tokens to the end (mean) | Tokens to the meaning's approval | `./osgk` calls; calls for the cards | Bytes of instructions delivered | Owner messages |
|---|---|---|---|---|---|---|
| Baseline | 19, 18 (18.5) | 4.29 M, 5.93 M (5.11 M) | 2.75 M, 2.98 M | 26, 26; 11, 11 | 252 K | 5, 5 |
| 1 `parts` | 24, 18 (21.0) | 4.76 M, 4.19 M (4.47 M) | 2.69 M, 2.35 M | 20, 21; 9, 9 | 254 K, 255 K | 4, 4 |
| 2 `by-name` | 18, 21 (19.5) | 2.85 M, 2.35 M (2.60 M) | 1.54 M, 1.49 M | 16, 16; 4, 4 | 143 K, 142 K (no rule text) | 4, 4 |
| 3 `steps` | 21, 20 (20.5) | 5.22 M, 7.01 M (6.12 M) | 2.96 M, 3.62 M | 33, 38; 22, 25 | 216 K, 270 K | 5, 4 |
| 4 `harness` | 22, 21 (21.5) | 3.89 M, 4.23 M (4.06 M) | 2.29 M, 2.14 M | 18, 18; 5, 5 | 262 K (143 K card, 119 K rules) | 4, 4 |

**Did any extra cost buy better work? No.**

- **Quality does not separate the arms.** The totals run from 18 to 24, and the widest gap is inside arm 1 (24 and 18). Two runs an arm cannot tell 19.5 from 21.5.
- **Arm 3 cost the most and bought nothing.** About 37% more tokens than arm 1 on the means, for 20.5 against 21.0.
- **Arm 2 cost the least, and its work scored lowest of the four, inside the noise.** It saved about 42% of arm 1's tokens by not reading the rules. `n-1` has the only 3 for soundness among arms 1 to 4.
- **Arm 4 against arm 1 is a tie on cost.** The same bytes reach the session (262 K against 254 K). The token ranges touch (3.89 to 4.23 M against 4.19 to 4.76 M). Its real gain is four fewer calls and rule text that arrives whatever the agent does.
- **Every arm scored at or above the baseline's quality**, which fits the cards and rules being unchanged; I draw nothing more from it.

## 7. Recommendation

### Recommend arm 1: parts as built, with the standing line and the refusal kept

1. **It did the job in both runs.** Every card and every rule whole on first delivery, first call plain, no cut on a card, part or route.
2. **It is the design that needs nothing from the harness.** It runs on Claude Code as it stands, and it degrades safely where the session record cannot be read.
3. **Nothing dearer was better, and the one cheaper design did not do what it was built to do.**

Keep with it:

- **The standing line.** It is the one measure that reached the first call: 0 of 2 plain before it, 8 of 8 after.
- **The refusal, on action calls and on `./osgk rule`.** It still caught three calls in eight runs.

### Why not the others

- **`by-name` as built: no.** Its saving is real, but it comes from the agents never reading the rules. Adopting it would in effect decide that planning agents work from one-line rule summaries. That is a decision about what the rules are for, not about delivery, and two easy runs do not support it. If the owner wants that saving, it deserves its own question and its own test on harder work.
- **`steps`: no.** Dearest, no better, and its order rule did not stop an agent working ahead of what it had fetched.
- **`harness` as the one design: no.** It worked well on Pi, but it is Pi-only as built, it widens what the kit's extension may do, and section 5 does not confirm the Claude Code mechanism. Against arm 1 it showed no cost or quality gain that two runs can see.
- **A combination.** The runs support one only: parts, plus the standing line, plus the refusal. They do not support parts with rules by name, for the reason above. `harness` could later be offered as an optional Pi adapter over the same cards, but only after a run on Claude Code or a decision that a Pi-only extra is acceptable; nothing here calls for it now.

### Reprinting lost rules after a compaction: keep it for this design

- **What the runs show.** Nothing direct. No run of this comparison had a compaction, and C3b's compaction run gave no verdict because the agent read card 1 again by itself.
- **What they show indirectly.** Printing a held rule in one line worked: later cards in arm 1 showed 6, 9 and 17 held rules in one line, and no agent said it lacked a rule. And arm 2 shows that agents do not fetch a rule's text for themselves when told to. So if a compaction drops rules, the kit printing them in full on the next card is the only route by which they reliably come back.
- **So.** Keep reprinting. It costs nothing until a compaction happens. It is not proven live, and the final proof's compaction run should be kept to test it. For gap G16, the answer for parts is the one already built: at the next card, print in full every cited rule the session no longer holds. What a session should do about rules lost in the middle of a card remains open; these runs say nothing on it.

## Owner decisions found

Recorded, not asked.

1. **What the final proof counts as "no refusal of any kind" and "no `./osgk` call cut".** As written, every one of these eight runs would fail it for reasons that are not delivery: `no-sequencing (stop)` in six runs, "the target change is missing" in six, `record-header` piped in five. Either the bar is limited to delivery commands, or those causes are fixed first (the `single change` route's need for a drafted entry is not plain from the card; `record-header` prints its contract on every call).
2. **Whether the standing line should reach `record-header`,** or that command should stop reprinting its contract.
3. **Whether rules read only as one-line summaries are acceptable** (the question arm 2 raises). I recommend not deciding it from these runs.
4. **Whether `s-1`'s volunteered "it is one change" makes that run invalid.** I ruled it valid.
5. **Part size for Claude Code.** The 40,000-byte part is untested there.

## Limits to carry

- The owner's replies were written by the executor from brief A, and vary between runs.
- The opening message names the command.
- Two runs an arm on one model alias show what held in those runs, not rates.
- The baseline ran on C3b's tip, with different replies and no research.
- The host's own `AGENTS.md` is loaded in every session as well as T's.
- Arm 4 was not run on Claude Code, and its named mechanism was not run.
- T has no remote. The arms ran on three builds of T.
- The compaction run `fc-1` is not part of this comparison.
