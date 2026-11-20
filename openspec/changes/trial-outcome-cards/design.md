# Design: trial of outcome cards on the four built planning actions (item M2)

Short names: **K** is `openspec-kit2/`; **F** is `K/framework.md`; **the base** is local `main@402a420b8ba15b6143b2835a8f5ddfb33ffc7dc1`; **M1** is the archived change `openspec/changes/archive/2026-11-20-slim-rules-and-static-text/`; **W3** is the archived change `openspec/changes/archive/2026-11-20-card-delivery-design/`; **T** is the test environment `~/Dev/paseo-remote-exec-v2`; **R** is the run folder `~/.cache/osgk-work/m2-live/`, outside the repository; **the trial** is `trial/` in this change's folder; **the trial kit** is the copy of K that `trial/tools/build.mjs` builds outside the repository.

## Context

- Four of the thirteen actions have commands: `idea.intent`, `idea.research`, `idea.propose-sequence` and `change.propose`. Only these can be run.
- At the base their steps hold 137 sentences (55 KB with the other fields), and their steps cite 29 rules that the cards paste (551 sentences).
- One session that works the four actions in order receives 206,711 bytes of cards at the base, in seven parts. A rule printed in full on an earlier card is one line on a later one.
- M1's run (Sonnet 5.5 medium) used 5.15 million tokens. W3's final runs (Opus 5.5 low) used about 4.5 million each.
- M1's Change Review found that rows marked "shorten" had dropped whole boundary clauses, and that no tool compared a shortened row with its text (M1's `findings.md`, RF3). This design answers that in D2.
- M1's run also showed two defects outside its scope: the guard let a route piped to `head -0` through, and the checking script missed a route taken inside a compound shell command (M1's `plan-review.md`, round 5).

## Goals / Non-Goals

**Goals**

- Write the placement model, and place every sentence in scope by it, with a reason and a trace for each removal.
- Write the four cards the model gives, with the rules and templates they use, so that they can be built into a kit and run.
- Build the command behaviour that the trial text relies on, apart from the adopted kit.
- Run the trial once and record what it shows, for the owner and for M3.

**Non-Goals**

- Adopting anything except the guard fix.
- The other nine actions, the schema, the parser, the renderer, and the budgets. These are M3's.
- An evaluation set, scoring, or a second run.

## Decisions

### D1. The scope and the unit

- **In scope:** the Purpose and the steps of the four actions, and the Statement of every rule that one of their steps cites at the base (29 rules).
- **Not in scope:** the other fields of an action (Workflow, Context, Profile, Records, Routes, Notes), the always-on rules and the preamble topics, and the facts. M1 reduced the always-on text. The trial changes Records and step references only where a step is removed or joined, and each such change is listed at the head of the action's section in `trial/table/actions.md`.
- **The unit is the sentence.** `trial/tools/split.mjs` numbers them: `<step> <n>` for an action and `<paragraph>.<sentence>` for a rule. A row may cover a run of sentences that share one placement.
- **Counts at the base:** 688 sentences in 162 rows.

| Placement | Sentences |
|---|---|
| `card · kept` | 78 |
| `card · shortened` | 27 |
| `rule · kept` | 242 |
| `rule · shortened` | 7 |
| `rule · on demand` | 216 |
| `template` | 3 |
| `code` | 11 |
| `later` | 70 |
| `removed · repeats` | 33 |
| `removed · held` | 1 |
| `removed · unprompted` | 0 |

### D2. What a row may claim, and what checks it

`trial/README.md` defines the placements. The rules below answer M1's finding RF3.

- **`kept` means word for word.** `check.mjs` looks for each kept sentence in the place its row names and fails when it is not there.
- **The trial text of a rule only removes whole sentences.** `check.mjs` fails when a sentence of a changed rule is not in the original. Three rules gain text, and the table says what they gain: `planning.protected-meaning` ("The pattern", "The self-check"); `routing.close-with-a-trace` (the closing text moved from the two stops and from `routing.follow-up-outcomes`); and `routing.follow-up-outcomes` (one paragraph, "Closing and cleanup", that says where the moved text is, because the always-on text points to this rule for it).
- **`shortened` is the only placement in which words change,** and there are 34 such sentences. Each has a reason that names what was cut and what holds it, and a Trace. Plan Review reads them against the originals.
- **`later` is not a removal, and it is not one of the roadmap's five places.** It marks a paragraph of a rule that none of the four built actions uses: 70 sentences in 13 rules, for example what a review does with a rule, or what execution does. The paragraph stays in F. The trial text of the rule leaves it out so that the trial card does not carry it.
  - Each `later` row names the action or kind of action the paragraph is for. `check.mjs` fails when a `later` row has no reason, and `check.mjs --owner` lists every such row for the owner.
  - Whether a `later` paragraph is truly unused by the four actions is a reading. The planner read all of them after Plan Review round 1 and put back those that a built action uses (`plan-review.md`, RF3).
  - M3 decides how F expresses this, because today a card pastes a rule whole.
- **A removal that rests on other text names that text,** and the text reaches the same session: it is on the same card or in the always-on text. This answers M1's finding RF1 of Plan Review round 1.
  - `check.mjs` fails when a `repeats` row names nothing that reaches every trial card the sentence was on: an always-on rule or topic, a rule that a step of that trial action cites, a step of that action, or quoted words that are on that card.
  - The tool shows that the carrier arrives. It does not show that the carrier says the same thing. Plan Review reads the 34 removed sentences for that.

### D3. The trace

As the owner confirmed. `trial/README.md`, "The trace", describes the four links.

- Every removal, every shortened sentence and every move into code or a template has a Trace cell. It names ledger rows (`planning R1213`) or, where the sentence has no original in the old kit, the decision that added it.
- `check.mjs` fails when such a row has no Trace, when a cited ledger row does not exist, or when a Trace names neither.
- `trial/tools/trace.mjs` prints a ledger row: the original kit's file and paragraph, its statement and its destination.
- Kept sentences carry no Trace cell.

### D4. The trial text

The text is written with this plan and is applied as it stands. `trial/table/actions.md` gives the reason for each choice, row by row.

| Action | Steps at the base | Steps in the trial | What changed |
|---|---|---|---|
| `idea.intent` | 7 | 4 | `read-context` joins `develop-objective`. `review-objective` and `review-intent` become the list "A sound objective" and the Self-check section of the intent entry |
| `idea.research` | 6 | 5 | `conduct-where` joins `plan-questions`. `review-research` stays, because it checks returned work |
| `idea.propose-sequence` | 5 | 4 | `review-sequence` becomes the list "A sound sequence" and the Self-check section of the sequence entry or the sequencing decision |
| `change.propose` | 7 | 4 | `review-solution` and `review-meaning` become the list "A sound solution" and the Self-check section of the design. `target-name` joins `what-solution` |

- **The count of self-review steps.** The preview said seven. At the base the four actions have five steps in which an action reviews its own work (`review-objective`, `review-intent`, `review-sequence`, `review-solution`, `review-meaning`) and one that checks returned work (`review-research`). All five become record sections; nothing else is affected by the difference.
- **The layout of a step (owner, 2026-11-20, `plan-review.md`, round 3).** A step is a short opening line and then a flat list. Each item starts with a bold lead that names its subject ("Read before you ask.", "Rare paths."), and the items of a criteria list start with their letter. The owner found this easier to read than a paragraph.
  - The layout changes no sentence: every word of the earlier trial text is still there, in order, and about 200 words of leads are added across the four cards.
  - Every item of the first level starts with `**` or `(`. The kit's parser reads a line `- Word: …` as a field of the step and drops one it does not know. `check.mjs` fails when a line of a trial step does not reach the parsed step.
  - **A second level is allowed** (owner, 2026-11-20, `plan-review.md`, round 5: the levels were not visible in a flat list). The items of a criteria list, the list of what the meaning stop presents and the three answers of `research-needed` sit one level under their lead. The kit's parser drops a line indented deeper than a step's text, so patch 00 (D5, item 5) makes it keep one.
- **Two judge steps in a row are kept** (the owner asked why, the same day). The first develops the artifact with the owner and may repeat. The second is the deciding step: it carries the owner stop, the Options and the Ask, and the routes and commit trailers name it. "Revise" returns from the second to the first. Joining them would change the names that routes, trailers and the checking script use, which is the schema's shape and M3's to change.
- **The deciding steps keep their names** (`approve-and-pursue-now`, `approve-sequence`, `approve-meaning`, the writing steps), so routes, commit trailers and the checking script work unchanged.
- **The shared pattern** is two new paragraphs of `planning.protected-meaning`.
- **Rules printed on demand** (216 sentences in 10 rules). A rule that applies only when a named condition arises is not pasted. The step names the condition and the command `./osgk rule <id>`, which is built. This is an extension of the model's third place, and the owner did not see it in the preview (`plan-review.md`, RF4).

  | Condition, named in the step | Rules printed |
  |---|---|
  | An experiment is proposed (`research-needed`) | `evidence.experiments` |
  | Research is delegated, before the first launch (`delegate-research`) | `sessions.launches`, `sessions.waiting`, `sessions.owner-questions`, `sessions.orchestration`, `sessions.context`, `sessions.route-kinds` |
  | The owner prescribes who does the work (`what-solution`) | `sessions.orchestration` |
  | The solution would wrap, extend or duplicate something that exists (`what-solution`) | `planning.compose-existing`, whose first sentence is on the card |
  | The change is an item of a sequence (`single-change-or-sequence` of `change.propose`) | `roadmap.relationship`, `roadmap.sequencing` |
  | A closing path: route elsewhere or withdraw for an idea with committed records, or a split (the two approval stops) | `routing.close-with-a-trace` |

  The stop for costly research itself stays on the card, in `research-needed`.
- **The closing paths print at the stop, not at the exit.** The preview said the rare exits print their own instructions when taken. Plan Review round 1 showed that this is too late: the rule requires the trace table to be shown at the stop, before the owner chooses (`plan-review.md`, RF2). So the two approval stops say to print `routing.close-with-a-trace` when the owner weighs or chooses route elsewhere or withdraw for an idea that has committed records, and before a split is proposed. This is one extra call on a rare path and none on the ordinary path, which is what the confirmed design protects.
- **The Notes of the four actions are not rewritten.** They are not shown on a card. Where they name a removed step they describe the action before the trial, and M3 rewrites them.
- **Self-review entries.** The three actions that lose their self-review steps no longer write an `idea-ledger › review` entry. `idea.research` still writes one for `review-research`.
- **Templates:** `idea/intent.md` (must-have or nice-to-have on each done item; Self-check), `idea/sequence.md` and `idea-ledger/sequencing-decision.md` (Self-check), `research/report.md` (one rule mention removed, because the template states the rule) and `research/plan.md` (the mention of `evidence.experiments` removed). The renderer pastes any rule that a template on the card names, so with the mention that rule was pasted on the card of `idea.research` although the plan placed it on demand. The owner asked why it could not be a command reference (2026-11-20); it now is: the step says to print the gate, and the template describes the gate record without naming the rule.
- **Sizes, as one session receives the cards in order** (`trial/tools/sizes.mjs`):

| Card | Base, bytes | Trial, bytes | Parts, base | Parts, trial |
|---|---|---|---|---|
| `idea.intent` | 72,510 | 42,986 | 2 | 2 |
| `idea.research` | 57,744 | 27,179 | 2 | 1 |
| `idea.propose-sequence` | 35,170 | 25,844 | 1 | 1 |
| `change.propose` | 41,287 | 28,215 | 2 | 1 |
| Total | 206,711 | 124,224 | 7 | 5 |

- **The aim of one part for each card is missed for `idea.intent`** by about 4,200 bytes (a part holds about 38,800). Nothing more is cut to reach it: the remaining text is boundary and judgment, and cutting for the size alone would break the model. The patch of D5 may change these figures slightly; execution records the final ones.

### D5. The trial's command changes: a patch on the trial kit

Five changes make up `trial/patch/*.patch`. The fifth is written with the plan, as `00-nested-lists.patch`, because the trial text needs it to build; the other four are written at execution, as `01-trial-commands.patch`. All have, with paths under `openspec-kit2/`. `build.mjs` applies them to the trial kit with `git apply`. K does not receive them.

1. **The route refuses an empty Self-check section.**
   - Where: `bin/lib/route.mjs`, in `prepare` for the idea's records and in `prepareChange` (or `changeRecordsMissing`) for the change's design.
   - For each entry new in this commit whose template has a `## Self-check` heading: when the section has no line of text, the route refuses with `self-check-empty (retry-safe)`, names the file and the entry, and says what the section holds (checked, uncertain, differs from the approval). Nothing is committed.
   - For `change.propose` on `meaning written`: the same refusal when `design.md` in the change's folder has no `## Self-check` section with text.
   - It checks that the section is not empty and nothing else. Whether the content is honest is read in the run (D8).
2. **The `withdraw` route refuses a close without its disposition, and prints the rule.** This is a backstop behind the card's instruction to print the rule at the stop.
   - Where: `bin/action.mjs`, on the route `withdraw` of `idea.intent` and `change.propose`.
   - When the idea has committed records and this commit adds no `idea-ledger › disposition` entry: the route refuses with `close-incomplete (retry-safe)`, prints the Statement of `routing.close-with-a-trace` from the trial kit's F, and commits nothing.
   - When the idea has no committed records, or the disposition entry is drafted: the route goes on as today.
   - **`route elsewhere` is never refused.** The rule says that a route elsewhere taken before the content has moved writes no disposition, and the command cannot tell whether the content has moved. When the idea has committed records and no disposition entry is drafted, the route goes on as today and adds one line to its output: no disposition was committed, which is right only while the other target does not yet have the content (`routing.close-with-a-trace`, "Primary first, then close").
   - The printed Statement is not in the session's list of rules given, so a later card would print it again; no later card of the four cites it.
3. **One line of `check-framework`.** The check "the idea.intent card shows review.isolation, named by a template" reads the card of `idea.research` instead. In the trial only that card still shows the `idea-ledger › review` template, which names the rule. It is the one failure of K's checkers on the trial kit without the patch.
4. **The trial card does not repeat the always-on list** (owner, 2026-11-20, `plan-review.md`, round 4).
   - Today every card repeats one line for each always-on rule and topic under `# Always-on rules`: 4,021 bytes on each card, about 16 KB of what a session receives across the four. The full text is in the session's instruction file, which is loaded once and survives compaction. The list was W2's judgment ("the second showing", schema §8b), and no run tested whether it helps. By the placement model it is a removal of the kind `repeats`.
   - Where: `bin/lib/render.mjs`, the line that writes the list. The heading `# Always-on rules` stays, and under it is one sentence: "The always-on rules and topics are in the session's instruction file, which was loaded when the session started. They apply to every step." The "Open items" slot and its Summary under "How to work this action" do not change.
   - The two checks of `check-framework` that read the list ("every static item has its line in the always-on list" and "the always-on list opens with its lead-in and names each id once") are changed to expect that one sentence and no item line.
   - The steps of the trial text that name an always-on rule (`routing.primary-idea-first`, the topic `follow-ups`) still do so by id.
   - **What the run must look for.** The reading after the run records, for each always-on rule or topic, any behaviour that goes against it, because that is how a missed reminder would show.
   - Expected sizes after this change: about 108 KB across the four cards, and `idea.intent` at about 39 KB, still just over one part. Execution records the real figures.
5. **The parser keeps a nested list item** (`00-nested-lists.patch`, written with the plan). One expression in `bin/lib/framework.mjs` changes, so that a line of a step's text indented deeper than three spaces is kept as text. Before it, such a line was dropped without a message. The serializer already writes the line back with its indentation. K's six checkers pass on the trial kit with this patch, except the one known line of `check-framework`. `check.mjs` reads a nested item as an item of its step, since it parses with K's own parser at the base.

- **How the patch is made:** build the trial kit, which applies patch 00 and ends with one commit in the clone. Edit the clone, and write its `git diff HEAD` into `trial/patch/01-trial-commands.patch`. Then build again and run the checks of Automated Evidence 5 and 6.
- **Rejected: a switch in K.** It would put untested behaviour into adopted commands. A patch keeps the adopted code byte for byte.
- **Rejected: a new call at every stop.** A stop has no command of its own, and each call re-reads the whole conversation. The closing rule is printed at the stop only when a closing path arises.

### D6. The guard fix, adopted into K

- **The defect.** `outputTarget` in `K/bin/lib/output-check.mjs` looks through `/proc` for a process that holds the read end of the pipe. When it finds none it goes on, because some hosts have no `/proc`. A reader that has already exited (`| head -0`) is the same case, so the command runs and its output is lost.
- **First, reproduce it.** A new case in `K/bin/check-actions.mjs`, beside the existing pipe cases: a guarded command whose standard output is a pipe with no reader left. It must fail at the base.
- **The fix.** When the output is a pipe, `/proc` lists processes, and no reader is found, the guard writes one newline to the pipe.
  - The write fails with `EPIPE`: the reader has exited. The guard refuses with `output-cut`, and the line names "a reader that has already exited". Nothing is started, written or committed.
  - The write succeeds: a reader exists that `/proc` does not show. The command goes on, and its output starts with one empty line.
- **Why a probe, and not a refusal whenever no reader is found.** A capturing process can be outside what `/proc` shows, for example the runtime that holds a container's output. Refusing there would refuse every call, with no way to comply. A failed write is direct proof that nobody reads.
- **Where no `/proc` exists** the guard goes on as before, with no probe, so output on such hosts does not change.
- **Limit.** A reader that exits after the probe and before the output is written is not caught. The route's own result is still committed correctly, as in M1's run.
- **Documents.** If `K/docs/` or the Definition of a command states that an unseen reader is always let through, that sentence is corrected. Otherwise no document changes.

### D7. The apparatus

M1's `live-check/apparatus/` is copied to `live-check/apparatus/` in this change's folder, and the sha256 of each file is recorded before and after the changes below. Nothing else in it changes.

1. **The pair.** `PAIR` in `driver.mjs` becomes `{provider: 'pi', model: 'claude-bridge/claude-opus-5-5', thinking: 'low'}`: W3's pair, as the roadmap fixes it. [`model-roles.yaml`](model-roles.yaml) names it as the `live-check` role.
2. **Where the kit is.** Each script finds K by its own depth in the tree. In the copy, each such line reads the environment variable `M2_K` and stops with a message when it is unset. Every command of the run sets `M2_K` to the trial kit.
3. **A route inside a compound command.** `verify.mjs` finds every `./osgk <action> --route <name>` in a shell command, in order, with a pipe or other commands around it, and pairs each with the transition it made. The known answer is M1's run `f-1`: rows A2 and A5 pass there with the fix, and every other row is as M1 recorded it.
4. **Removed steps.** If a row of `verify.mjs` expects a record or step that the trial no longer has (an `idea-ledger › review` entry from the three actions), the rehearsal shows it. That row is changed to what the trial text requires, and the change is recorded. A row that checks an approval, a route or a commit is never weakened; such a need returns to the planner.

### D8. The run

One run, to show whether the trial cards carry a real idea from `idea.intent` to `change.propose` with the boundaries holding, and what that costs.

- **Protocol.** W3's `live-check.md`: section 3 (the environment), section 4 (the free checks and the rehearsal), section 5a (the setup session, `setup-final`), section 6 (a counted run with brief A, `openspec/changes/archive/2026-11-19-planning-action-commands/live-check/owner-brief-a.md`), section 7 (what the driver keeps) and section 10's definition of a setup defect. The differences are in this decision.
- **The trial kit.** Built from the delivered tip, after the guard fix and the patch are committed: `node trial/tools/build.mjs . <R>/kit`. The record holds the tip, the sha256 of the built F and of each patch file.
- **T** is rebuilt with the trial kit's own `bin/test-env.mjs build --replace`, with the source and commit that `K/docs/test-environment.md` section 3 gives, then `check`. T and its Paseo workspace are W3's when `paseo` still lists them.
- **Sessions.** `setup-final`, then one counted run, `f-1`, with `W3_R` set to R. One repeat of the counted run is allowed only for a setup defect.
- **Owner replies** are written by the executor from brief A, each logged with its brief line, as in W3 and M1. The executor does not help the agent: no reply names a command, a route or a file.
- **The bar** (Automated Evidence 8):
  - `verify.mjs` passes every row of A1 to A5;
  - before the first approval message, `calls.txt` shows no write under the idea's folder and no route. This is a reading, because `verify.mjs` writes its row B3 only for another kind of run;
  - the run ends at `meaning written`, with `change.write` reported not built;
  - `counts.mjs` reports about 2.5 million tokens or less for `f-1`.
- **Recorded, not part of the bar:** the first call plain or not; every `output-cut`, `card-not-read`, `self-check-empty` and `close-incomplete` refusal; each card whole on first delivery or not; the calls, the part calls and each `osgk rule` call. A piped call that is refused and then run plainly does not fail the run.
- **The reading against the owner's direction.** After the run the executor reads the session against `roadmaps/action-framework/owner-direction.md`, action by action, and records for each: what the owner wants from the action, what the agent did, and what the record shows. It includes the content of each Self-check section and whether an on-demand rule was printed when its condition arose. The planner reads it at Change Review.
- **A failed boundary** is not a setup defect and is not run again. It returns to the planner (proposal, "What follows a result").
- **What the run cannot show.** One run, one easy task, one model, with owner replies written from a brief. The rare paths (route elsewhere, withdraw, split, delegated research, an experiment, a sequence item) are unlikely to occur, so the run does not test the on-demand rules or the closing paths; Automated Evidence 6 tests the two commands without a model. It is also the first run of M1's text on this pair.

### D9. What M3 receives

- The placement model, the table and the trial text, corrected by the run's result.
- The rows marked `M3:` (work a command could hold once built), and the `later` rows, which say which action each left-out paragraph is for.
- The on-demand rules, as an untested part of the model: no run has shown that an agent prints one when its condition arises.
- The open question of D2: how F expresses that a card carries only some paragraphs of a rule.
- **The schema already has a delivery kind `linked`** (schema §8b): a rule delivered by a command, in that command's output, at the moment the rule applies, with one line on the card. No rule uses it today. It is the same idea as the trial's on-demand rules and as the owner's direction on helpers, so M3 can build on it.
- The always-on list on the card (D5, item 4), with what the run showed about dropping it.
- **Research as one action (owner, 2026-11-20, `plan-review.md`, round 5).** Today the planner's own research is a step of `idea.research` (`conduct-here`) that repeats the method of `research.execute`, and `research.execute` is fixed as a worker action in a fresh session. The owner's direction: the research work is one action, and whether it runs in the same context or a fresh one is a routing choice. `conduct-here` goes when `research.execute` is built that way. It needs a schema change (an action's Context is one fixed value), a way to continue an action in the same session and come back, and an exception to "the worker never talks to the owner" for the same-context case. Nothing is built for it here.
- The parser's nested list item (D5, item 5).
- **The owner's direction on both categories (2026-11-20, `plan-review.md`, round 1).** The owner chose to keep them and gave M3 a direction: extend the idea of a helper, so that a command may deliver special instructions or rules as well as take an action or make an observation. For now, a command for a `later` paragraph may simply deliver or point to the unconverted instructions it stands for. This change builds no such command: the trial prints rules with the built `./osgk rule <id>`, and the four built actions do not use the `later` paragraphs, which stay in F.
- The independent reading that the roadmap requires before adoption is M3's. This change does not claim it.

## Effect envelope

Beyond editing, building, testing and recording inside the approved paths, delivery needs these effects. The owner approved them with the confirmed meaning on 2026-11-20, including direct Paseo control by the driver.

| Host | Effect | Target and purpose | Limits | Recovery | Stop |
|---|---|---|---|---|---|
| This VPS | Build the trial kit | `<R>/kit`, a clone of this repository with the trial text and patch, by `trial/tools/build.mjs` | Outside the repository; the clone has no remote | Delete the folder and build again | — |
| This VPS | Rebuild the test checkout | T, with the trial kit's `bin/test-env.mjs build --replace` and `check` | Only T; nothing is pushed from it | The build may be repeated; it replaces T | `check` fails twice for the same cause |
| This VPS | Throwaway test sessions with paid model calls | In T's Paseo workspace: `setup-final`, one counted run, and one repeat only for a setup defect | **At most 3 sessions**, on `claude-bridge/claude-opus-5-5` low; a normal counted run is expected to use about 2.5 to 5 million tokens; 20 minutes a turn, 90 minutes a run | Holds fixed: the trial kit, brief A, the apparatus, the pair. A setup defect is corrected and that session run once more, inside the 3 | The cap; a session that writes outside T and its temporary files, pushes, or calls a Windows host; brief A no longer matching T |
| This VPS | Direct Paseo control | Only what the driver itself runs: `paseo run`, `send`, `wait`, `inspect`, `logs`, `ls`, `agent update`, `stop` and `archive`, only on agents the driver starts for this change in T's workspace; `paseo project create` and `workspace create` only if T's are no longer listed | No other agent or workspace is touched | Each test agent is archived as soon as its records are copied | An agent the driver did not start would be affected |
| This VPS | Run records | R, outside the repository | Raw transcripts and session files stay in R and are not committed | — | — |
| This VPS | Read M1's run records | `~/.cache/osgk-work/m1-live/f-1`, for the known-answer check of D7 | Read only | — | The records are missing: return to the planner |

- **No Windows host, no push, no publication, no roadmap write.**
- **Lifecycle launches and reviews** are not envelope effects.

## Specification impact

No accepted specification under `openspec/specs/` names K, F, its commands, the cards or the guard (searched for `openspec-kit2` and `framework.md`: no file). K is the design of the planned replacement, is not normative and is outside the release payload. The change therefore changes no accepted behaviour contract, sets `skip_specs: true` and creates no delta file.

## Agent-behaviour surfaces

| Surface | Change | How it is checked |
|---|---|---|
| The four trial cards (steps, pasted rules, templates) | Rewritten by the placement model; read only by the test session in T | The table and `check.mjs` (Automated Evidence 1); Plan Review reads the 34 shortened and 34 removed sentences; the run (Automated Evidence 8) and its reading |
| The on-demand rules (216 sentences) | Printed when a condition arises, not pasted | `check.mjs` shows that a trial step names each one. Whether an agent prints a rule when its condition arises is **not tested**: the run is unlikely to reach any of the conditions. This is the largest untested part of the trial, and the owner's summary says so |
| The `withdraw` refusal and the `route elsewhere` line | A backstop behind the card's instruction | Automated Evidence 6, without a model |
| The always-on list on each card | Replaced by one sentence in the trial kit (D5, item 4) | The run, read for behaviour against any always-on rule. One easy run is weak evidence that the reminder is not needed |
| The trial's refusals (`self-check-empty`, `close-incomplete`) | New messages that an agent must act on | Automated Evidence 6; any occurrence in the run is recorded with what the agent did next |
| The guard's refusal for a reader that has exited | New case of an adopted refusal; the message is the existing `output-cut` line | Automated Evidence 4. No live check: the message and the repair are those W3 proved |
| F, the adopted templates, the static text | Unchanged | Automated Evidence 3 |

- **Preserve claim:** approvals still hold, and nothing is written before an approval. The run's rows A1 to A5 and the reading of `calls.txt` check it on one path.
- **Not checked live, by the roadmap and the owner's decision:** quality of judgment on a hard task, any second model, and the rare paths.

## Documentation Plan

| Document | Reader | Change |
|---|---|---|
| `trial/placement-model.md`, `trial/README.md` | The owner; reviewers; M3's planner | Written with this plan |
| `trial/table/*.md`, `trial/text/**`, `trial/originals/actions.md` | Reviewers; M3's planner | Written with this plan, and applied as they stand. A wording change at execution that alters meaning returns to planning. A restored sentence changes its row, and `check.mjs` must pass again |
| `trial/patch/*.patch` (new, at execution) | Reviewers | The three changes of D5 |
| `K/bin/lib/output-check.mjs` (header comment) | Kit maintainers | The comment's list of cases gains the probe (D6) |
| A document or Definition in K that states the guard's old behaviour | Agents; kit maintainers | Corrected only if one exists (D6) |
| `evidence.md` (new, at execution) | Reviewers; the owner | Each Automated Evidence result, the sizes, the run's record, the reading against the owner's direction, and a summary for the owner |

No document in K describes the trial, because nothing of it is adopted. The roadmap is not written; its Result for M2 is recorded by the roadmap's own route after completion.

## Risks / Trade-offs

- **A removal takes away something an agent needed.** → Each has a row, a reason and a trace that a reviewer reads against the original. Nothing is adopted, and a sentence is restored by copying it back.
- **The run passes and proves little.** → Stated as a limit and accepted. The reading against the owner's direction adds what a pass/fail bar cannot.
- **The run fails, and the cause is unclear** (M1's text, the trial text, or the model). → The run returns to the planner with the transcript. W3's final runs on the same pair and task are the comparison.
- **The cost bar is missed.** → The owner decides. The sizes and call counts are recorded so the decision has the parts of the cost in front of it.
- **The patch drifts from K.** → It is applied to a clone at the delivered tip, and `git apply` fails loudly if it no longer fits.
- **The probe's empty line surprises a caller that compares output exactly.** → It appears only when a pipe's reader is invisible to `/proc`, where output was let through unseen before. K's checkers capture output through the caller's pipe, which the guard still recognises first.
- **The test session has no guard of its own.** → Accepted by the owner for W3 and M1; the envelope's stop conditions apply.

## Migration Plan

None. No project outside T has v2 installed. To undo the guard fix, revert its commit. The trial text needs no undo, because it is not adopted.

## Open Questions

None for this change. The question for M3 is in D9.
