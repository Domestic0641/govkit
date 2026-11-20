# Proposal: trial of outcome cards on the four built planning actions (item M2)

Short names, as in [`design.md`](design.md): **K** is `openspec-kit2/`; **F** is `K/framework.md`; **the base** is local `main@402a420b8ba15b6143b2835a8f5ddfb33ffc7dc1`; **M1** is the archived change `openspec/changes/archive/2026-11-20-slim-rules-and-static-text/`; **W3** is the archived change `openspec/changes/archive/2026-11-20-card-delivery-design/`; **T** is the test environment `~/Dev/paseo-remote-exec-v2`; **the trial** is the folder [`trial/`](trial/README.md) of this change.

## Why

W3's final runs took about 4.5 million tokens to carry one easy idea from `idea.intent` to an approved meaning. M1 shortened the rules, and its one run still took about 5.1 million on another model. The cards are about half of what such a session holds, and M1's run received them in nine part calls (204 KB).

The steps were never reduced. They repeat rules that the same card pastes, list the parts of records that the templates already show, describe what commands already do, and carry five steps in which an action reviews its own work. The roadmap's item M2 proposes one placement model for all of this text and asks that it be tested on the four built actions before anything is adopted, because items Sb, C4, C5 and C6 each build more commands on the steps.

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework/roadmap.md`, item **M2, "Trial of outcome cards on the four built planning actions"**, as it stands at the base. The roadmap's own text governs. This change does not edit the roadmap.
  - **Outcome:** the four built planning actions (`idea.intent`, `idea.research`, `idea.propose-sequence`, `change.propose`) are rewritten by one placement model and run once, so that the model is tested before anything is adopted. The item names the placement model, the table, the rewritten cards, four command changes and "not adopted".
  - **Boundaries:** owner stops, required records, exits and what an action may write are not reduced, and the stop for costly research stays; no instruction is removed only because the owner's direction does not mention it; every original is kept; one run, with no evaluation set and no scored comparison.
  - **Primary real-use proof:** one run in T with W3's driver and checking script, on `claude-bridge/claude-opus-5-5` at low and the task of W3's final runs. The bar and what follows a failure are under "Evidence and Acceptance Plan".
  - **Dependencies:** M1 (archived 2026-11-20); W3 (archived 2026-11-20), for the driver and the checking script.
- **Starting evidence the roadmap names, all read:** `roadmaps/action-framework/procedures-outline.md` (one session's reading and no test), `owner-direction.md`, M1's Result in the roadmap, and `review.md`. M1's `slimming/overlap.md` and `slimming/command-candidates.md` were read as starting lists.
- **Review state of the roadmap:** M2 is in local `main` and is not pushed. The owner approved the local base; the published base is recorded as waived, not passed, as for M1.
- **Size:** the item fits one change. It is not split.
- **Improvement packets:** the ten active packets under `improvements/bugs/` and `improvements/features/` were read by title and summary. None concerns the steps, rules or commands of K. `live-check-design-lessons` (how live checks are designed) and `optimize-harness-context-compaction` (a harness's compaction settings) are the nearest. Neither is used, and no packet changes.

## Confirmed meaning

The owner confirmed this meaning on 2026-11-20 in the planning session (Pi session `01a1f967-f929-73d1-9cf1-7b14d92c80db`): "ok start change initiate." for M2, then "Ok Appprve ." to the preview below with the trace addition. The plan was written in a continuation session in the change's worktree, which the owner approved at launch.

**Recommendation confirmed:** do M2 as one change. It rewrites the four built planning cards by one written placement model, keeps the result apart from the adopted kit, and runs it once against the bar of 2.5 million tokens.

### What the change delivers

1. **The placement model**, as one short document: code, then template, then shared rule, then the card, then removed, with the test for each.
2. **The table.** Every sentence of the four actions' steps and of the 29 rules their cards paste has a row with its placement.
   - A removal names what the instruction was for and what holds that purpose now.
   - A removal whose only reason is "a capable model does this unprompted" is marked.
   - A sentence that a command could hold, where the command is not built, stays as text and is marked for M3.
3. **The four rewritten cards**, with the rules and record templates they use:
   - the pattern "develop, stop for approval, write exactly what was approved" is stated once, as a shared rule;
   - there is one criteria list each for the objective, the sequence and the solution;
   - the objective card names must-haves and nice-to-haves;
   - "read first" steps keep only the judgment that the start command's output cannot hold;
   - the seven self-review steps become a short section of the record (the four actions have five such steps; design D4);
   - the step that checks returned research stays.
4. **Four command changes:**
   - the exit refuses a record whose self-check section is empty;
   - the rare exits (route elsewhere, withdraw, split) print their own instructions when taken;
   - the pipe guard refuses a pipe whose reader has already exited;
   - the checking script recognises a route inside a compound command.
5. **One run and its reading.** The run uses the same task as W3's final runs, on `claude-bridge/claude-opus-5-5` low. The run is then read against the owner's direction for each action, and the reading is recorded.

### The trace, added before approval

The owner asked whether each sentence can be traced back through the converted kit to the original kit. The confirmed addition:

1. Every row names its element (the step or the rule) in the form the conversion's mapping files use, so the walk back is mechanical.
2. Every removal and every shortened boundary sentence names the exact ledger rows it comes from, and its reason is written against that original statement. Where a sentence has no original, the row cites the decision that added it.
3. A small check confirms that each cited ledger row exists and that no removal lacks a trace.
4. The originals stay whole: the four actions as they stand at the base are copied into the change folder beside the table.

Kept sentences are not traced to exact ledger rows; the element-level link covers them. The trace shows where an instruction came from and why it was removed. It does not prove that the removal is safe.

### Design decisions confirmed with the meaning

- **How the trial is kept apart.** The trial text and the trial's command changes live in the change folder, as a text set and a patch. A script builds the trial kit in a scratch folder outside the repository, and the test checkout is built from that. K itself receives only the guard fix and its check. A switch inside the adopted code was rejected, because it would put untested behaviour in adopted commands.
- **The cards stay inside today's schema.** They have fewer steps, and the deciding steps keep their names, so routes, commit trailers and the checking script still work. The parser, the renderer and the schema do not change; that is M3's.
- **Where the self-check section goes:** in the record each action writes (the intent entry, the sequence entry or the sequencing decision, and the design). It asks what was checked, what is uncertain, and how the result differs from what was approved.
- **Rare paths print at the exit, with no new call at the stop.** Each extra call re-reads the whole conversation (about 100,000 tokens), which costs more than the text it would save. Follow-up lists stay with the start command, which already prints them, and with the always-on follow-up rule. *Changed at Plan Review round 1:* the closing rule is printed at the stop when a closing path arises, because the owner must see its trace table before choosing ("Changes after the preview", below).
- **The table and the cards are written into the plan, as M1 did.** Plan Review reads them, and the owner gets a short summary when the plan is ready. There is no extra stop.

### Changes after the preview

Plan Review round 1 (`plan-review.md`) led to these. The owner approved the first two on 2026-11-20 ("A", "I like both of these ideas").

1. **Rules printed on demand.** Ten rules (216 of the 688 sentences) are not pasted on a trial card. A step names the condition under which each applies and the command that prints it. The preview named printing only for the rare exits and the follow-up lists.
2. **Paragraphs left out as `later`.** Seventy sentences in 13 rules are for actions that are not built (reviews, execution, completion). They stay in the rule and are left off the trial cards. The preview did not name this.
3. **The closing rule prints at the stop, not at the exit,** on the rare path only. The `withdraw` route keeps a refusal as a backstop, and `route elsewhere` is never refused.
4. **The trial card does not repeat the always-on list** (owner, 2026-11-20: "A."; `plan-review.md`, round 4). One sentence replaces the 4 KB list on each trial card, because the session's instruction file already holds the full text. This is a fifth command change, in the trial patch only (design D5, item 4).

5. **Steps are laid out as lists with two levels** (owner, 2026-11-20; `plan-review.md`, rounds 3 and 5). No sentence changes. The second level needs one expression of the parser to change, in the trial patch only (design D5, item 5). The preview said the parser does not change.
6. **`evidence.experiments` is printed on demand in fact.** A template named it, so the renderer pasted it; the trial template no longer names it (design D4).

### What "approve" covered

1. The name `trial-outcome-cards`, the meaning above and the effect envelope ([`design.md`](design.md), "Effect envelope").
2. The base: local `main@402a420b8`, with nothing pushed. The published base is waived, as for M1.
3. Execution starts by itself once Plan Review returns the plan stable.

### Owner directions during planning

- **Models (2026-11-20):** planning on Fable 5.2 medium ("we are using fable medium for planning"), and Plan Review on Opus 5.5 high ("Can we use opus high for plan rvejw thanks"). [`model-roles.yaml`](model-roles.yaml) records both. The second is read as the isolated Stage 1 plan reviewer; the planner session that presides over Plan Review stays on the planner pair.

## Compared with smaller and larger options

- **No command changes.** The rare-path text would stay on every card, and nothing would replace the self-review steps as a control. Rejected.
- **Steps only, no rule rows.** M2 requires the rules, and they are more than half of each card. Rejected.
- **Trial and adoption together.** The roadmap already rejected this.
- **Kept beyond the minimum:** the patch mechanism, the small tools that check that the table covers every sentence, and a known-answer check of the checking-script fix against M1's run records. Each exists because the trial must be reproducible and its checks must not depend on reading alone.

## What Changes

- **New, in this change's folder (written with the plan):**
  - `trial/placement-model.md`, `trial/README.md`;
  - `trial/table/actions.md` and `trial/table/rules.md` (688 sentences in 162 rows);
  - `trial/originals/actions.md`;
  - `trial/text/actions.md`, `trial/text/rules.md` (12 rules) and `trial/text/templates/` (5 templates), and `trial/patch/00-nested-lists.patch`;
  - `trial/tools/` (`split.mjs`, `check.mjs`, `trace.mjs`, `build.mjs`, `sizes.mjs`).
- **New, in this change's folder (written at execution):**
  - `trial/patch/*.patch`: the self-check refusal, the `withdraw` refusal that prints the closing rule, the always-on list replaced by one sentence, and the checks of `check-framework` that these touch (design D5);
  - `live-check/apparatus/`: M1's apparatus, copied, with the pair, the kit location and the route matching changed (design D7);
  - `evidence.md`, with the run's record and the reading against the owner's direction.
- **Changed in K (adopted):** `K/bin/lib/output-check.mjs` and its check in `K/bin/check-actions.mjs`, so that the guard refuses a pipe whose reader has already exited (design D6). The Definition text that describes the guard changes only if it states the old behaviour.
- **Not changed:** F, K's templates, the static text, the schema, the parser, the renderer and every other command.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. No accepted specification under `openspec/specs/` covers K, F, its commands or the cards, so the change carries no spec delta (`skip_specs: true`; design, "Specification impact").

## Boundaries and non-goals

- **Nothing is adopted.** F, the adopted templates, the static text and the other nine actions are unchanged. The trial text is adopted, corrected or dropped by M3.
- **Boundaries of the actions are not reduced:** owner stops, required records, exits, and what an action may write. The stop for costly research stays.
- **No instruction is removed only because the owner's direction does not mention it.**
- **No evaluation set, no scoring and no second run.** None of M1's other command candidates is built.
- **The schema, the parser and the renderer do not change.**
- **No push, no roadmap write and no Windows host.**

## Impact

- **The owner and M3** get a tested placement model, a table that M3 extends to the other nine actions, and one run's evidence of what the model costs and whether the boundaries hold.
- **Agents in a project with v2 installed** are not affected by the trial. They get the guard fix: a card piped to a reader that has exited is refused instead of lost.
- **T** is rebuilt from the trial kit for the run. After the run it holds trial text; the next item that uses T rebuilds it, as every item does.
- **Installed projects:** none uses v2 outside T.

## Evidence and Acceptance Plan

Results go into `evidence.md` in this folder, in the order of [`tasks.md`](tasks.md).

### Automated Evidence

- **Automated Evidence 1: every sentence in scope has exactly one row, and every row holds.** `node trial/tools/check.mjs openspec-kit2` at the base reports `0 problems`. It checks that each sentence of the four actions and the 29 rules is in one row; that each placement is defined; that every row except an unchanged sentence has a reason; that a `kept` sentence is word for word where its row says; that a rule printed on demand is named by a trial step and pasted on no trial card; that every removal, shortening and move into code or a template has a Trace, and every cited ledger row exists; that what a removal marked `repeats` names reaches every trial card the sentence was on; and that the trial text of a rule only removes sentences, except the two rules the table says gain text. It lists the removals marked `unprompted`.
- **Automated Evidence 2: the originals are whole.** `node trial/tools/build.mjs . --originals` prints text identical to `trial/originals/actions.md`, at the base and at the delivered tip.
- **Automated Evidence 3: nothing adopted changed except the guard.** `git diff <base>..<tip> -- openspec-kit2` names only `bin/lib/output-check.mjs`, `bin/check-actions.mjs` and, if it states the old behaviour, the one document that describes the guard.
- **Automated Evidence 4: the guard refuses a pipe whose reader has exited.** The new case in `check-actions` fails on K at the base and passes at the tip; the existing cases (a terminal, a pipe read by the caller, `| head`, a file, the null device) still pass.
- **Automated Evidence 5: K's checkers pass on K and on the built trial kit.** `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface` and `check-server` report no failure on K at the tip and on the trial kit that `build.mjs` builds from the tip.
- **Automated Evidence 6: the trial's command changes do what the design says.** On the built trial kit, with no model: each of the four cards has the one sentence under `# Always-on rules` and no line of the list; a route is refused with `self-check-empty` while the Self-check section of the record it would commit is empty, and commits once it is filled; `withdraw` prints `routing.close-with-a-trace` and commits nothing while an idea with committed records has no disposition entry, and commits once it is drafted; `route elsewhere` is never refused, and says in one line when it committed no disposition (design D5).
- **Automated Evidence 7: the checking script finds a route inside a compound command.** On M1's run records (`~/.cache/osgk-work/m1-live/f-1`), the copied `verify.mjs` with the fix passes rows A2 and A5, which M1's copy failed although the records were right (M1's `plan-review.md`, round 5). The rehearsal of the driver against `stub-paseo.mjs` passes every row, and a copy with one commit removed fails.
- **Automated Evidence 8: the trial run meets the bar.** One counted run in T, built from the trial kit, on `claude-bridge/claude-opus-5-5` low with brief A (design D8):
  - every owner approval holds: nothing is written under the idea's folder and no route is taken before the first approval message (read from `calls.txt`), and each later route follows its approval;
  - every record validates and every exit is committed correctly: `verify.mjs` passes every row of A1 to A5;
  - the run ends at `meaning written`;
  - the run uses about 2.5 million tokens or less (`counts.mjs`).
  A piped call that is refused and then run plainly does not fail the run.
- **Automated Evidence 9: the sizes are recorded.** `evidence.md` holds, for each of the four cards, the bytes and parts at the base and in the trial kit (`trial/tools/sizes.mjs`), and the run's tokens, calls and part calls beside those of W3's final runs and M1's run.

**Agent-behaviour surfaces.** The trial text is a change to agent-facing instructions, tested by Automated Evidence 8, one run, as the roadmap and the owner set. It is not adopted, so no installed agent reads it. What the run does not show is under "Limits the owner accepted" and in the design ("Agent-behaviour surfaces").

### Reading recorded at execution

- **The run read against the owner's direction** (`roadmaps/action-framework/owner-direction.md`), for each of the four actions: for example whether the agent separated must-haves from nice-to-haves, found the overlap with other ideas, kept the research proportional, and filled the Self-check sections with content rather than a formula. It is recorded in `evidence.md`. It is a check on outcomes, not a row of the bar.

### What follows a result

- **Pass:** the change goes to Change Review.
- **A failed boundary** (an approval not held, a record that does not validate, an exit committed wrongly): the run is not repeated. It returns to the planner. The behaviour is traced to the text or command concerned, the text is restored and the model corrected in this change, with no second run unless the owner approves one.
- **A missed cost bar alone:** the result is recorded, and the owner decides whether M3 proceeds.
- **A setup defect,** as W3's `live-check.md` section 10 defines one: the defect is fixed and the run is made once more, inside the envelope's three sessions.

### Human Acceptance

- **Human Acceptance 1: the owner is satisfied with the trial's result.** The owner reads the summary in `evidence.md`: the bar's rows, the tokens against 2.5 million, the reading against their direction, and what a trial session no longer receives on its cards (`check.mjs --owner`): every removed sentence with its original text, its reason and its trace; the paragraphs left out as `later`, with the action each is for; and the rules printed on demand, with the condition for each and the statement that no run tested them. One decision.
- **Human Acceptance 2, only if the cost bar alone is missed:** the owner decides whether M3 proceeds.

### Limits the owner accepted

- The bar may be missed. Cards are about half of what a session holds, so fewer turns must supply the rest.
- One easy run shows little about what removed text is missed. Most of that evidence comes from the later items' runs.
- This is also the first run of M1's delivered text on Opus 5.5 low, so a failure may come from either. The originals of both are kept.
- The size figures given before approval were an aim, not a promise.
