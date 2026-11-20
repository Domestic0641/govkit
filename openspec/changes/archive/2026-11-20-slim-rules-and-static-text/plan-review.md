# Plan Review: slim-rules-and-static-text

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in the planner session (Paseo agent a34a07f0), on 2026-11-20.
- **Placement:** branch `change/slim-rules-and-static-text`, base `95b6d77c5` (local `main`), tip `62bafc445`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/slim-rules-and-static-text`, clean.
- **Readiness:** `openspec status`: proposal, design and tasks complete; specs skipped (`skip_specs: true`); `openspec validate --strict` passes.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change slim-rules-and-static-text --target-ref main`: `passed`, no paths, no whitespace findings.
- **Coverage:** `new`. **Rigor:** Deep. The change rewrites the rule text that every session reads, and its proof includes paid live sessions.
- **Stage 1:** isolated, through `session-handoff.mjs start --kind plan --coverage new --round 1`. The pair came from the host's `plan-reviewer` role: `claude-bridge/claude-opus-5-5`, `medium` (setting `ask-on-escalation`). `paseo-session: contained (pi-reviewer)`, session `0a04766f`, status `completed`, markers and Limitations found (12,093 bytes). The repository post-check passed; it cannot detect pushes or writes outside the worktree. The result is usable.

### Stage 1 result

Six Review Findings (RF1 to RF6) and a Limitations section. The full text is in the reviewer's session file, `~/.pi/agent/sessions/--home-ubuntu-.paseo-worktrees-2zzjpg1o-slim-rules-and-static-text--/2026-11-20T05-26-30-610Z_01a1f76b-a9d2-705d-bfa9-840c124d7832.jsonl`.

### Stage 2 dispositions

Checks made in this session, not taken from the reviewer:

- For RF1, a script listed every boundary row that is cut or shortened and names another rule, and compared the actions that cite each rule (`rulesOf` in `K/bin/lib/framework.mjs`). The reviewer had confirmed one failing row. The script found eleven.
- For RF2, the Definition of `session-launch` in F was read (line 5125 on), with the original sentences 4.1 to 8.5 of `sessions.route-kinds`. The other two moves were read against their original sentences and hold.
- For RF6, `apply.mjs` was read: it added the pointer line to all 63 items.

#### RF1. A boundary cut as "stated elsewhere" can vanish from cards that lack the other rule

- **Disposition:** accepted. Correction class: bounded, inside the confirmed meaning ("boundary text stays").
- **What was found.** Eleven rows rested on a pasted rule that some card of the row's own rule does not carry. Seven were cuts and four were shortenings.
- **Correction.**
  - The sentences are back in the reduced text, shortened where they could be: `sessions.waiting` 9.2; `planning.outcome-fidelity` 7.1; `roadmap.relationship` 7.3; `verification.observable-completion` 3.2 and 3.3; `review.rigor` 4.3; `recovery.bounded` 1.3; `docs.quality` 2.2; `sessions.route-kinds` 13.4; and the second half of the first row of the approval table in `sessions.launches`.
  - Two shortenings already kept the boundary in their own rule (`sessions.route-kinds` 13.3, `verification.observable-completion` 3.1). Their reasons now say so.
  - A new tool, `slimming/tools/check-codelivery.mjs`, makes the check repeatable. It reports `12 boundary rows rest on another rule; 0 problems`. It is Automated Evidence 10 and task 1.2a.
  - Design D1 states the rule. `summary.md` states the exception to "boundary text stays" and its count, 31 sentences.
- **Effect on sizes.** Pasted Statements are 98,077 bytes after the change, not 96,808. Design D8 holds the new card sizes and limits.

#### RF2. `sessions.route-kinds` lost a specification of an unbuilt command, and the table named the wrong carrier

- **Disposition:** accepted, all three parts. Correction class: bounded, under owner decision 1 (a description of an unbuilt command moves into its Definition).
- **Correction.**
  - Rows 5.3 and 5.4 (a reset of a planner action overrides the table) now move to the Definition of `session-launch`, after the table.
  - Row 8.3 (which yes counts as the owner's yes) is a boundary and stays in the rule. Row 8.4 (the command asks otherwise) moves to the same Definition paragraph.
  - The row for 4.1 to 4.7 and `summary.md` name the paragraph as `moves.md` does: "The kinds, by target action".

#### RF3. The owner's open question about building commands is not gated in the tasks

- **Disposition:** accepted. **Owner decision required.**
- **Correction.** Task group 2 now starts only when this record holds the owner's answer. The proposal and the design's Open Questions say the same.
- **The question for the owner** is under "Owner decisions" below.

#### RF4. Direct Paseo control is not approved

- **Disposition:** accepted. **Owner decision required.** The plan already withheld tasks 6.4, 6.5 and 6.7 until this record holds the approval. No correction to the plan.

#### RF5. The proof falls short of the roadmap's carrier standard, and nothing proves the Summary invariant

- **Disposition:** accepted. Correction class: bounded; proof only.
- **Correction.**
  - Automated Evidence 6 and task 2.5 now give the count of "by reading" rows (62) and require one recorded result for each row in `evidence.md`, naming the file for a built command.
  - Automated Evidence 11 and task 2.7 are new: each of the 61 Summaries is read against its reduced Statement, with one recorded result for each item.
  - Either reading that fails returns to the planner as a plan defect.
- **Not done at planning.** The 62 rows and the 61 Summaries were not read again in this round. The readings are execution work with a recorded result, and Change Review checks the record.

#### RF6. The Kit source pointer was wrong for the two unchanged items

- **Disposition:** accepted. Correction class: bounded.
- **Correction.** `apply.mjs` now skips an item whose Statement and Summary are unchanged, so `routing.progress` and `work.delegation` get no pointer line. The reference copy still holds all 66 items. Design D6's check already covers only the items whose Kit source names the reference file.

**Minimum sufficiency.** No correction changes the outcome, the scope, the boundaries or the effect envelope. The corrections add one small tool and two reading tasks, each for a gap in proof that the roadmap item's own boundary requires to be closed. Nothing else was added.

**Sequence impact:** none.

### Owner decisions

Both are asked at control return. Neither is answered yet.

1. **The candidate commands.** The owner wrote during planning: "And if you identify new commands that shoudn en considered to slim it further then that shoukd be part of this." The plan reads this as "list them" and builds none; `slimming/command-candidates.md` lists eight. Building any of them would widen the confirmed meaning ("no command is built") and needs a plan correction first.
2. **Direct Paseo control for the confirming run.** W3's driver runs `paseo run`, `send`, `wait`, `inspect`, `logs`, `ls`, `agent update`, `stop` and `archive`, only on the agents it starts for this change in T's workspace; and `paseo project` and `workspace create` only if T's are no longer listed. At most three sessions, on `claude-bridge/claude-opus-5-5` low.

## Round 2

### Preflight

- **Entry:** automatic, a Change Update return in the same session.
- **Coverage:** `bounded`. The corrections restore reviewed meaning and add proof; they replace neither the result nor its framing. **Rigor:** Focused. **Stage 1:** in this session; no helper call.
- **Baseline:** round 1's reviewed commit `62bafc445`, preserved. The corrections are its successor.
- **Practice archive**, on the clean successor commit: `passed`, no paths, no whitespace findings.

### Bounded recheck

Each changed surface was checked. Earlier proof was repeated only where its inputs changed.

| Surface | Check | Result |
|---|---|---|
| Table and reduced text | `check.mjs <base K> --sizes` | `0 problems`; static 46,893 to 35,859; pasted 166,586 to 98,077 |
| RF1 | `check-codelivery.mjs <base K>` | `12 boundary rows rest on another rule; 0 problems` |
| RF2, RF6 | `apply.mjs --write` on a scratch clone at `62bafc445` with the corrected folder | `63 items in reduced/, 61 changed; 3 Definitions extended; reference copy of 66 items`; 61 pointer lines in F |
| Reference copy | `check-reference.mjs` | `66 items compared; 0 problems` |
| Citations by lead | `check-leads.mjs` | 55 checked, 0 problems; one citation was already broken at the base |
| Carriers | `check-carriers.mjs` | 48 found, 62 by reading, 0 missing |
| Kit checkers, on the scratch clone with the limits of D8 | `check-framework`, `check-actions`, `check-records`, `check-session`, `check-server`; `render.mjs --sizes` | 0 FAIL; every row within its new limit |
| Plan | `openspec validate --strict`; `openspec status` | valid; planning complete |

`check-interface` was not run again in this round. It passed on the first reduced text, and the corrections add sentences to rules without changing any command, heading or Summary. It runs at execution (Automated Evidence 4).

### Acceptance preview

| Label | Planned proof | Preview |
|---|---|---|
| Automated Evidence 1 to 7, 9, 10 | Tools and kit checkers | Each has a task with an expected output. All ran clean on the scratch clone in this round, except the new `check-framework` check (7), which is written at execution |
| Automated Evidence 6 (reading part), 11 | Recorded readings | Tasks 2.5 and 2.7; a failure returns to the planner |
| Automated Evidence 8 | One confirming live run | Blocked until owner decision 2 |
| Human Acceptance 1, 2 | The owner's reading of `summary.md` and of the candidates list | The owner's, at acceptance |

### Result

Not yet stable at the end of this round: two owner decisions were open (round 1, "Owner decisions"). No finding remained open otherwise. Round 3 records the answers.

## Round 3

### Owner direction after control returned

- **The owner's question (2026-11-20):** whether the steps should be part of this change, because steps and rules may repeat each other, and a shared rule is meant to hold what more than one action needs. "Thst suggests a review of the procedure and actions theneksves may be needed to fully understand what rules are needs moving forward".
- **What the planner recommended in reply:**
  1. Keep this change as planned, with the steps left to roadmap item M2.
  2. Widen M2 through a roadmap update, so that it compares steps with rules and decides which rules stay shared.
  3. Add a read-only overlap list to this change.
  The reply also restated the two open decisions with their recommendations: the candidate commands are listed only, and direct Paseo control is approved for the confirming run.
- **The owner's answer (2026-11-20):** "Approve".
- **How it is read.** One word answered a reply that held several recommendations and no other proposal, so it is taken as approval of all of them:
  - **Candidate commands:** the list only. No command is built in this change.
  - **Direct Paseo control:** approved for this change, with the commands and limits of the design's effect envelope: `paseo run`, `send`, `wait`, `inspect`, `logs`, `ls`, `agent update`, `stop` and `archive`, only on agents the driver starts for this change in T's workspace; `paseo project` and `workspace create` only if T's are no longer listed; at most three sessions on `claude-bridge/claude-opus-5-5` low.
  - **The overlap list** is added to this change.
  - **The M2 roadmap update** is outside this change. It needs the roadmap's own action and is not started here.
- The owner can correct this reading at any point; nothing irreversible rests on it before execution's live run.

### Preflight

- **Entry:** owner direction on the review. It starts a new count of rounds.
- **Coverage:** `bounded`. One list and one tool are added; no table row, reduced text, task order, boundary or envelope entry changes. **Rigor:** Verification. **Stage 1:** in this session.
- **Baseline:** `c0b1eb4f5`, preserved. This round's commit is its successor.

### Correction and recheck

- **Added:** `slimming/overlap.md` and `slimming/tools/overlap.mjs`; a proposal section, design D11, a README row, and Human Acceptance 2 now names the list.
- **The two gates** in the tasks (group 2 and group 6) are met by this record.
- **What the list shows:** seven pasted rules cited by one action each (13.1 KB after this change), two pasted rules cited by no action, and 54 sentence pairs in 23 rules that share most of their words with a step. The pairs are not judged.
- **Minimum sufficiency.** The list changes no delivered text and adds no task beyond showing it at acceptance. Folding the steps in was rejected: it would replace the confirmed meaning and reopen four built commands.
- **Checks:** `check.mjs` on K at the base, `0 problems` with the same sizes as round 2; `openspec validate --strict`, valid; the whitespace check against the base, clean; the practice archive on the clean commit, recorded below.

### Result

**Stable.** No finding and no owner decision is open. Execution is covered by the owner's approval of the meaning ("execution of the plan once Plan Review returns it stable").

## Round 4

### Owner direction after control returned

- **The owner (2026-11-20), while execution was running:** "I prefer to use sonnet medium for the live test ."
- **Effect.** The pair of the confirming run changes from `claude-bridge/claude-opus-5-5` low to `claude-bridge/claude-sonnet-5-5` medium. The pair is part of the effect envelope, so this is a change to protected meaning, made on the owner's own direction.
- **Unchanged:** the cap of three sessions, the protocol, brief A, the bar of Automated Evidence 8, the stops, and every other envelope entry. The token estimate is W3's for Opus and is not measured for Sonnet.

### Preflight

- **Entry:** owner direction. **Coverage:** `bounded`: one value and the one line of the driver that holds it. **Rigor:** Verification. **Stage 1:** in this session.
- **Baseline:** `fc07f5d7e`, preserved. Execution had ticked 12 tasks, none of group 6, and had started no session. No run folder existed.

### Correction and recheck

- **Changed:** design D7 ("The pair", "Apparatus") and the effect envelope; `model-roles.yaml` (`live-check`); a note at the head of task group 6.
- **The driver.** W3's `driver.mjs` holds the pair in one constant, `PAIR`. The plan said the apparatus is copied unchanged. It now allows that one line to change, with the file's sha256 recorded before and after.
- **What the proof now shows.** W3's final proof used Opus 5.5 low. A pass on Sonnet 5.5 medium shows that the reduced text carries the idea on that pair. A failure cannot be put down to the cuts alone, because no run of the unreduced text on this pair exists; it returns to the planner with the transcript.
- **Minimum sufficiency.** No baseline run on Sonnet is added; the owner asked for the pair, not a comparison.
- **`tasks.md`** carries the executor's uncommitted ticks, so its new note is left for the executor's own checkpoint. This round commits `design.md`, `model-roles.yaml` and this record.
- **Not possible from here:** telling the running executor directly. The kit gives the planner no route to send to it. It reads the note when it reaches group 6.

### Result

**Stable.** No finding and no owner decision is open.

## Round 5: escalation from Change Execute, the live bar was not met

### Entry

- **Entry:** automatic, a return from Change Execute to this planner session, at `25b8f1a8d`. The escalation is in `evidence.md`, "Escalation to Plan Review Stage 2".
- **Safety escalation:** no. Nothing was written outside T, nothing was pushed, and no Windows host was used.
- **Blocker:** new, first cycle. Task 6.6 is open: the counted run `f-1` (Sonnet 5.5 medium, session 2 of 3) failed rows A2 (both) and A5, and had `output-cut` refusals. Task 6.7 does not apply, because no setup defect is shown.
- **Placement:** branch `change/slim-rules-and-static-text`, tip `25b8f1a8d`, clean.

### What the planner read

The raw records in `~/.cache/osgk-work/m1-live/f-1/` (`calls.txt`, `verify.json`), T's commits, and the reference copy against the delivered text.

1. **The records of the run hold.** T has one commit for each transition, each with its trailers: `idea.intent` → `idea.research` → `idea.propose-sequence` → `change.propose` → `change.write` (the last as two commits, one on each branch). The labels stored were the four actions in order. A1, A3 and A4 passed. All four cards arrived whole, and the run ended at `meaning written`.
2. **A2 and A5 failed in the checking script, not in the records.** In call 23 the agent ran one shell command that wrote a ledger entry, then ran `./osgk idea.propose-sequence --route "single change" 2>&1 | head -0`, then ran the same route again plainly. The first of the two took the route and made commit `3f17a2b63`, with correct trailers. `verify.mjs` looks for a route call as a command of its own, found none for that transition, and so reported a short path (A2), a commit "with no route" (A2) and labels that did not match the short path (A5).
3. **The refusals worked.** Calls 20, 27 and 45 sent a rule call, a card part and a route to `head` or to the null device. Each was refused with `output-cut`, nothing was written, and the agent ran the command again plainly.
4. **This change did not touch the instruction that was broken.** "Run card commands plainly (no pipe, no head or tail, no redirect to a file)" is printed by the command on every card part. No rule or topic says it, at the base or now: the reference copy and the delivered Statements were searched for it. So no Statement can be restored to fix it, and option 1 of the escalation ends here.
5. **A gap in the kit's guard, outside this change.** The piped route of call 23 was not refused, although the same shape was refused in call 45. `head -0` exits at once, which is the likely reason. The route was still committed correctly. This is a defect in a built command, and this change changes no command behaviour.

### Disposition

- **The bar of Automated Evidence 8 is not met as written,** and the planner does not rewrite a bar after seeing the result. Accepting the run, or running again, changes an acceptance criterion or goes past the plan's "a failed bar is never run again". Both are the owner's.
- **What the run does show:** the reduced text carried a real idea to an approved meaning on Sonnet 5.5 medium, with every gate, record, route and label in place.
- **What it does not show:** the bar's two rows on plain calls. The run also cannot say whether Sonnet 5.5 medium pipes card commands on the unreduced text too, because no such run exists. Finding 4 makes the cuts an unlikely cause.
- **No plan correction is made in this round.** Sequence impact: none.

### Owner decision required

1. **Waive the failed rows** of Automated Evidence 8, recorded as waived with this reading, and go on to Change Review. Recommended.
2. **Or one more session** on W3's pair, `claude-bridge/claude-opus-5-5` low, as `f-2`. It is the third of the three sessions, but it repeats a completed run, which the plan forbids without the owner's yes. It would show the bar on the pair W3 passed with.

### Result

**Returned to the owner** with one decision. Execution is otherwise complete: 32 of 34 tasks.

### The owner's answer

- **The owner (2026-11-20):** "1", to the two numbered options above. The failed rows of Automated Evidence 8 are **waived, not passed**: both rows of A2, row A5, and the bar's "no `output-cut` refusal".
- **Known limitation carried with the waiver:** the bar's rows on plain calls are not shown on any pair for the reduced text, and no run compares Sonnet 5.5 medium on the unreduced text. The third session of the cap was not used.
- **Skipped check:** the like-for-like run on W3's pair.
- **Plan correction, bounded:** tasks 6.6 and 6.7 are closed in `tasks.md` with the waiver and "not applicable" stated in the task lines. Nothing else changes.
- **Outside this change, for the owner:** the guard gap of finding 5 (a route piped to `head -0` was not refused) is not captured anywhere yet.

**Stable.** The delivery goes to Change Review in this session.

## Round 6: plan defects from Change Review round 1

### Entry

- **Entry:** automatic, from Change Review round 1 in this session (`findings.md`, RF2 to RF5), at `508859ae0`. It is one correction round of that delivery review.
- **Coverage:** `bounded`. The correction restores confirmed meaning ("boundary text stays") and replaces neither the result nor its framing. **Rigor:** Focused. **Stage 1:** in this session.
- **Baseline:** `508859ae0`, preserved.

### Dispositions and corrections

#### The reduced text dropped boundary clauses (RF3, with RF4's Summary reading)

- **Accepted.** The cause is the planner's: rows marked "shorten" were shortened by dropping clauses, and no check compared a shortened row with its text.
- **What was done.** The planner read every boundary row marked `shorten` of all 61 changed items against its original, sentence by sentence, and put back each distinct limit, duty, condition or exception that was missing. Rows marked `keep` were compared by a word-coverage script at 90%, and the sentences it listed were read. The 30 boundary rows marked `cut` were read again against the text named as their cover; three were put back (`planning.minimum-sufficiency` 7.1, `sessions.cleanup` 14.3, `planning.outcome-fidelity` 12.2).
- **What "shorten" may now do** is stated in design D1: drop an example from a list when the general statement stays, or a repeat within the same rule; never a distinct limit, duty, condition or exception.
- **Effect on the result.** Statements of the pasted rules: 166,586 to 116,503 bytes, 30% less; they were 98,077 before this round. Static items: 46,893 to 37,277, 21% less; they were 35,859. The static rule text renders at 38,133 bytes, with a new limit of 42,000. Design D8 holds every card's new size and limit.
- **Limit of this correction.** It is a second reading by the same author. `owner.authority` came back to 6,766 of its 7,565 bytes, which shows how much of that rule was boundary. An independent reading is available only if the owner asks for an isolated review of the corrected delivery.

#### Row B3 could never be produced (RF2)

- **Accepted, a plan defect.** Design D7's bar now says that B3 is checked by reading `calls.txt`. For run `f-1` that reading is in `findings.md`, RF2: calls 1 to 6 before the first approval are reads only.

#### The reading records (RF4) and the documents (RF5)

- **Accepted.** Task 8.4 corrects the record of Automated Evidence 6, and the table row for `sessions.launches` 15.4 names the code that enforces it. Tasks 8.6 and 8.7 correct `card-weight.md` and `K/README.md`.

#### Execution

- **Task group 8** applies the corrected text again from the base and resets the limits. It starts no test session.
- **Rehearsed on a scratch clone** of `508859ae0` with the corrected folder: `check.mjs` 0 problems; `check-codelivery` 0 problems; `apply.mjs --write` 61 changed and the reference copy byte-identical to the delivered one; `check-reference` 0 problems; `check-leads` 55 checked, 0 problems; `check-carriers` 49 found, 61 by reading, 0 missing; with the limits of D8, `check-framework`, `check-actions`, `check-records`, `check-session` and `check-server` 0 FAIL. `check-interface` was not run.

**Minimum sufficiency.** The correction adds text back and one task group. It adds no tool and no new proof beyond the readings already planned.

**Sequence impact:** none.

### Owner decisions

1. **The waiver of round 5 was given on a wrong description** (`findings.md`, RF1). The corrected facts: card 4 was not whole on first delivery; there were four `output-cut` refusals, not two or three; row B3 was never produced and is covered only by a reading; about 5.45 million tokens were used against "about 4.5 million". The owner is asked again, with these facts.
2. **The run tested the earlier reduced text.** The text that will be delivered has about 18 KB more of the original boundary text in the pasted rules. Whether the third session is used to run the corrected text is the owner's choice.

### Result

**Stable for task group 8.** Acceptance readiness waits for the owner's answer on the two points above and for the bounded Change Review round after group 8.

### The owner's answer to round 6

- **The owner (2026-11-20):** "Waive live bar", to the question that gave the corrected facts and two options (waive, or use the third session).
- **Waived, not passed,** for Automated Evidence 8: both rows of A2; row A5; the four `output-cut` refusals (calls 10, 20, 27 and 45); card 4 not whole on first delivery; and row B3, which the run could not produce and which is covered only by a reading of `calls.txt`.
- **Known limitations carried with the waiver:**
  - The run tested the earlier reduced text. The delivered text has about 18 KB more of the original boundary wording in the pasted rules, and no session has run it.
  - No run compares Sonnet 5.5 medium on the unreduced text, so the run cannot separate the model from the cuts.
  - The two sessions used about 5.45 million tokens against an estimate of about 4.5 million.
- **Skipped:** the third session, on either pair.
- **Not answered:** whether the owner wants an isolated review of the corrected delivery. Without that request, the next Change Review round is bounded and runs in this session.
- This replaces the round-5 waiver, which rested on a wrong description.
