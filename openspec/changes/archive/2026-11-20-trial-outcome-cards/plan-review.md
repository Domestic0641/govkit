# Plan Review: trial-outcome-cards

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in the planner session (Paseo agent 41025dd5), on 2026-11-20.
- **Placement:** branch `change/trial-outcome-cards`, base `402a420b8` (local `main`), tip `1b8d5e746`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/trial-outcome-cards`, clean.
- **Readiness:** `openspec status`: proposal, design and tasks complete; specs skipped (`skip_specs: true`); `openspec validate --strict` passes.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change trial-outcome-cards --target-ref main`: `passed`, no paths, no whitespace findings.
- **Coverage:** `new`. **Rigor:** Deep. The change rewrites agent-facing instructions for four actions, and its proof includes paid live sessions.
- **Stage 1:** isolated, through `session-handoff.mjs start --kind plan --coverage new --round 1`. The pair came from the change's `plan-reviewer` role, as the owner asked on 2026-11-20: `claude-bridge/claude-opus-5-5`, `high`; requested and observed agree. `paseo-session: contained (pi-reviewer)`, session `3d8badcc`, status `completed`, markers and Limitations found (16,194 bytes). The repository post-check passed; it cannot detect pushes or writes outside the worktree. The result is usable.

### Stage 1 result

Eight Review Findings (RF1 to RF8) and a Limitations section. The reviewer had no shell: it ran no tool, read about 15 of the shortened and removed sentences against their originals, and checked the `later` rows of four rules. The full text is in the reviewer's session file under `~/.pi/agent/sessions/--home-ubuntu-.paseo-worktrees-2zzjpg1o-trial-outcome-cards--/`, session `3d8badcc`.

### Stage 2 dispositions

**An error of order, recorded.** The corrections below were made in the working tree before this record was written. The skill asks for the record first. Nothing was committed before the record, and the record and the corrections are one commit.

Checks made in this session, not taken from the reviewer:

- For RF1 and RF2, the original rule (`K/framework.md`, `routing.close-with-a-trace`, "Primary first, then close" and "Empty cells") and the trial text of both stops were read.
- For RF3, every `later` row was printed with its sentences and read against the four trial actions (133 sentences at the reviewed tip).
- For RF5, the two original steps and `planning.protected-meaning`, "What the explanation conveys", were read clause by clause.
- For RF6, `K/framework.md` was searched for every pointer to `routing.follow-up-outcomes`.
- After the corrections: `check.mjs` reports `0 problems`; the trial kit builds; K's six checkers pass on it except the one known line of `check-framework`; `openspec validate --strict` passes.

#### RF1. The new exit refusal blocks a legitimate "route elsewhere"

- **Disposition:** accepted. Correction class: bounded. The plan broke the boundary "exits are not reduced".
- **Confirmed:** the rule says that a route elsewhere taken before the content has moved writes no disposition, and the command cannot tell whether the content has moved.
- **Correction:** design D5, item 2: only `withdraw` is refused. `route elsewhere` is never refused; it adds one line when it committed no disposition. Tasks 3.3 and 3.5 follow, with the missing case as 3.5 (d).

#### RF2. The close rule is printed after the owner's choice

- **Disposition:** accepted. Correction class: bounded, and it changes one design decision that the owner confirmed ("rare paths print at the exit, with no new call at the stop"). It is reported to the owner below.
- **Confirmed:** the rule requires the trace table to be shown at the stop with every cell filled, and "Dropped, owner approved" is valid only for a part approved at that stop. Printing at the exit is too late.
- **Correction:** both approval stops now say to print `routing.close-with-a-trace` and show its trace table at the stop, when the owner weighs or chooses route elsewhere or withdraw for an idea with committed records, and before a split. There is no extra call on the ordinary path, which is what the confirmed decision protects. The `withdraw` refusal stays as a backstop. Design D4 and D5, the placement model, and the proposal ("Changes after the preview") say so.

#### RF3. `later` acts as an untraced removal, and some rows cover text the four actions use

- **Disposition:** accepted, all three remedies. Correction class: bounded, restoring text.
- **Confirmed by the full reading:** the reviewer's five rows, and others of the same kind. Eleven `later` rows in all were wrong or doubtful.
- **Correction:**
  - `owner.authority` is unchanged in the trial: every sentence is kept. The planner had left out eleven of its sentences, in seven rows, as `later`. The reviewer named three rows; two more (11.3 and 12.4) apply to the planning approvals as well. The rule is the authority boundary of every approval, so no part of it is cut for the trial.
  - `sessions.context` and `sessions.route-kinds` are printed on demand before the first launch in `delegate-research`.
  - `evidence.validate-relative-to-claim` 5.1 and `review.rigor` 4.1 to 4.3 are back in the trial text: `review-research` is a review, and it can hand a unit back.
  - `check.mjs` fails when a `later` row has no reason or is used for an action's sentence, and `check.mjs --owner` lists every `later` row.
  - `later` went from 133 sentences to 70. The remaining rows were read: each is for a review, execution, acceptance, completion, publication or `change.write`.
- **Not done:** no tool can check that a `later` paragraph is unused by the four actions. Design D2 says it is a reading.

#### RF4. Two placement categories that the approved meaning does not name carry a large part of the scope

- **Disposition:** accepted as a matter for the owner. After the corrections the two categories are 286 of 688 sentences: 216 printed on demand (10 rules) and 70 left out as `later` (13 rules).
- **Assessment:**
  - Both fit the roadmap's model in kind: a shared rule is still stated once, and nothing is removed from F. But the preview named printing only for the rare exits and the follow-up lists, and it did not name `later`.
  - The on-demand rules are about 31 KB of the 80 KB that the trial cards lose, so the choice bears on what the run measures.
  - No run will test whether an agent prints a rule when its condition arises. Brief A reaches none of the conditions.
- **Route:** the owner decides (below). The plan now states both categories with their counts in the proposal ("Changes after the preview"), design D2 and D4, Human Acceptance 1 and task 6.4.

#### RF5. Some "repeats" and "held" removals are not covered

- **Disposition:** accepted. Correction class: bounded, restoring text.
- **Correction:**
  - `idea.intent` `develop-objective` 2 is back whole on the card (`card · kept`), and "with its likely value" is back in `approve-and-pursue-now`.
  - `change.propose` `approve-meaning` 2 has back the before-and-after meaning, "the problem, the explored direction and the important design decisions with the alternatives rejected" (the reviewer named the third part; the first two parts of that clause were not in the rule either), and the governing sequence item or standalone objective. The row now quotes the words of the rule that hold each clause still cut.

#### RF6. Stale cross-references

- **Disposition:** accepted. Correction class: bounded.
- **Correction:**
  - The trial `routing.close-with-a-trace` points to its own paragraphs.
  - The trial `routing.follow-up-outcomes` gains one paragraph, "Closing and cleanup", that says where the moved text is. The always-on topics are not changed, and they point to this rule.
  - The line "Trial text … not adopted" is no longer added to the Notes, so the test session's kit does not say that it is a trial.
  - The Notes are not rewritten. The table and design D4 say so, and that M3 rewrites them.

#### RF7. The owner's view of the removals is neither readable nor complete

- **Disposition:** accepted. Correction class: bounded.
- **Correction:** `check.mjs --owner` prints every removed sentence with its original text, reason and trace, the `later` rows with the action each is for, and the rules printed on demand with their conditions. Human Acceptance 1 and task 6.4 use it.

#### RF8. Inconsistencies

- **Disposition:** accepted. Correction class: bounded.
- **Correction:** the proposal's "Why" says five steps; the confirmed-meaning text keeps the preview's "seven" with a note. Task 6.5 repeats the comparison of Automated Evidence 2 at the delivered tip.

### The reviewer's limitations, as they stand

- The counts, the sizes, the ledger rows and the base were not checked by the reviewer. The planner's own runs of the tools are the evidence, and execution task group 1 repeats them.
- About half of the shortened and removed sentences were not read by the reviewer. The planner wrote them. An independent reading of every removal is required by the roadmap before adoption, in M3; this change does not claim it.
- The guard fix's premise (a write to a pipe with no reader fails with `EPIPE` under Node on this host) is not tested in the plan. Task 2.1 reproduces the defect before the fix, and a different result returns to the planner.
- Brief A's fit with the bar was not checked by the reviewer. W3 and M1 ran it against the same rows.

### Owner decision required

**The trial leaves 286 of 688 sentences off the cards in two ways that the preview did not name.** Both keep the text in the rule; neither removes anything.

1. **Printed on demand (216 sentences, 10 rules, about 31 KB).** A step names a condition, and the agent runs `./osgk rule <id>` when it arises: an experiment, delegated research, a prescribed orchestration, building on something that exists, a sequence item, and the closing paths.
   - **For:** these rules apply to rare paths, and pasting them costs every session. The roadmap's model asks for exactly this for the rare exits.
   - **Against:** nothing tests that an agent prints a rule when its condition arises. Brief A reaches none of the conditions.
2. **Left out as `later` (70 sentences, 13 rules).** Paragraphs for actions that are not built: reviews, execution, acceptance, completion, publication.
   - **For:** the four built actions do not use them.
   - **Against:** "unused" is the planner's reading, and the first reading was wrong or doubtful for eleven rows.

**Options**

- **A (recommended): keep both, as the corrected plan has them.** The owner's summary at acceptance shows both lists, and says that no run tested the on-demand rules. M3 receives that as an open point.
- **B: paste the on-demand rules again, and keep `later`.** The four cards grow by about 31 KB, to about 157 KB against 207 KB at the base. The trial then tests less of the model and costs more.
- **C: paste both again.** The trial then tests only the steps.

### Result of the round

The plan was corrected for RF1 to RF3 and RF5 to RF8. **It is not declared stable**, and execution does not start, until the owner answers the decision above. A bounded recheck of the corrections follows the answer.

### The owner's answer

On 2026-11-20 the owner answered: "A", and "I like both of these ideas. essentially we extend the idea of helpers to include commnds that provide special isntrucitons/rules or comands that take actions/observations... for now the \"later\" commands can simply deliver/repeat/reference the unconverted instructeions that represent htem?" The owner also asked when they review the new cards.

- **Option A stands:** both categories are kept as the corrected plan has them.
- **The direction about helpers is for M3,** and is recorded in design D9. It changes nothing in this trial: rules are printed with the built `./osgk rule <id>`; the `later` paragraphs stay in `framework.md`, and none of the four built actions uses them. A command that delivers the unconverted text of a `later` paragraph is not built here.
- **The owner's question about reading the cards** is answered in the planner's reply: the plan's only owner reading was at acceptance, after the one run.

## Round 2

### Preflight

- **Entry:** the owner's answer to round 1. Coverage `bounded`: the corrections restore text and narrow one refusal, and replace neither the result nor its framing. Stage 1 in this session.
- **Placement:** branch `change/trial-outcome-cards`, base `402a420b8`, worktree as in round 1, clean before this record.

### Bounded recheck

- `check.mjs`: `4 actions and 29 rules; 688 sentences; 162 rows`, `0 problems`, no `unprompted` removal.
- The trial kit builds from the tip. K's six checkers pass on it except the one line of `check-framework` that the patch of design D5 changes.
- Sizes: 42,733, 30,135, 25,555 and 27,654 bytes; 126,077 in 5 parts (design D4).
- Each correction of round 1 was read in the plan: D5 item 2 with tasks 3.3 and 3.5; the two approval stops; `owner.authority` absent from `trial/text/rules.md`, so unchanged; the restored clauses on the two cards; the pointers of the two routing rules; `check.mjs --owner`.
- `openspec validate --strict` passes, and the practice archive is `passed`.

### Acceptance preview

Human Acceptance 1 is one decision on the trial's result, read from `evidence.md`. Human Acceptance 2 applies only if the cost bar alone is missed.

### Result

**Stable.** No finding is open.

## Round 3

### Owner direction after control returned

On 2026-11-20 the owner read the steps of `idea.intent` as the planner showed them and said: "I like how you formatted item 1. with bullets and bolded intro text. easier to rad than number 2. also wondering why we need 2 judge stpes one after the next? what is the rationale? wonder if we can convert these to more point form or procedural bullets/lists grouped under subjeadings s. easier to riad."

Execution had not started: the planner held the launch for the owner's reading.

### Preflight

- **Entry:** human, the owner's feedback above. Coverage `bounded`: the layout of the trial steps changes and no sentence does. Stage 1 in this session.
- **Placement:** branch `change/trial-outcome-cards`, base `402a420b8`, tip `bd65f52d1`, clean before this record.

### Disposition

- **The layout:** accepted, as a correction inside the confirmed meaning. Every trial step is now a short opening line and a flat list whose items start with a bold lead. Design D4 states the rule and its limit: the kit's parser allows no nested list and drops a list item that looks like a field, so every item starts with `**` or `(`.
- **Two judge steps in a row:** answered, and kept. Design D4 gives the reason. Joining them is a change to the schema's shape, which is M3's.

### Correction and recheck

- `trial/text/actions.md` was rewritten by inserting line breaks and leads only. A word-by-word comparison with the earlier text shows every earlier word present, in order; the additions are the leads and the list markers.
- `check.mjs` gains check 8: no line of a trial step is lost by the parser. It was tried on a copy with one item written as `- What you decide: …`, and it failed as it should.
- `check.mjs`: `688 sentences; 162 rows`, `0 problems`. The trial kit builds; K's six checkers pass on it except the one known line of `check-framework`.
- Sizes: 42,970, 30,451, 25,834 and 28,198 bytes; 127,453 in 5 parts.
- `openspec validate --strict` passes.

### Result

**Stable.** The launch of Change Execute stays held until the owner says go.

## Round 4

### Owner direction after control returned

On 2026-11-20 the owner read the whole `idea.intent` card and asked: "whya re the always on rules referenced when they are already loaded in agents.md. that is repetitive?" The planner answered that the list is W2's deliberate second showing, 4,021 bytes on each card, never tested, and outside the table's scope because the renderer writes it. The planner offered A, drop it on the trial cards through the trial patch, or B, keep it and record it for M3. The owner answered: "A."

### Preflight

- **Entry:** human, the owner's decision above. Coverage `bounded`: one more change in the trial patch, and no trial text or table row changes. Stage 1 in this session.
- **Placement:** branch `change/trial-outcome-cards`, base `402a420b8`, tip `b9391216f`, clean before this record.

### Disposition

- **Accepted, on the owner's decision.** It changes protected meaning in one respect: the confirmed meaning named four command changes and said the renderer does not change. The fifth change is in the trial patch only; the adopted renderer is untouched.
- **Comparison with the smaller option.** Keeping the list (B) tests less of the model and costs about 16 KB a session. Dropping it adds one line to the patch, two changed checks and one thing for the reading to look for. Nothing else is added.
- **Risk stated to the owner:** if the reminder did real work, the run may show an always-on rule missed, and one easy run is weak evidence that it did not.

### Correction and recheck

- Design D5 has item 4, with the exact sentence, the two checks that change and what the reading looks for. D9 gives M3 the result and notes the schema's existing delivery kind `linked`. The proposal ("Changes after the preview", item 4; What Changes; Automated Evidence 6) and tasks 3.4a and 6.1 follow.
- `check.mjs`: `0 problems`. `openspec validate --strict` passes. The trial text and table are unchanged since round 3.
- **A gap the planner reported and did not correct:** the definitions of the facts `idea.summary` and `follow-ups.new-ideas` still name steps the trial removed. Facts are outside the trial's scope (design D1), and the owner did not ask for a change.

### Result

**Stable.** The launch of Change Execute stays held until the owner says go.

## Round 5

### Owner direction after control returned

On 2026-11-20 the owner read the steps of the other three cards and said they "seem fine", though "still a bit long". The planner proposed four edits, and the owner answered: "1 ok 2. yes 3. why cant it be rerefenced as a command? 4. yes" and "i noticed that the levels of budllets are not clearly visible... can you fix that." Earlier the same day the owner said of `idea.research`: "the research wrok should still be done in the research execution action no? teh difference being that it is routed same context not fresh context?"

### Preflight

- **Entry:** human, the owner's answers above. Coverage `bounded`. Stage 1 in this session.
- **Placement:** branch `change/trial-outcome-cards`, base `402a420b8`, tip `ca341552a`, clean before this round's edits.

### Dispositions and corrections

1. **`conduct-here` (owner: ok).** "As research.execute would" is back in the step, and one sentence is added: for a simple plan this is every question, and no worker is started. The table row says so.
2. **Research as one action (owner: yes).** Recorded in design D9 as a direction for M3, with what it needs. Nothing is built.
3. **`evidence.experiments` (owner asked why it cannot be a command reference).** It can. The planner had proposed to correct the plan to say the rule is pasted; the owner's question was the better answer. The trial template `research/plan.md` no longer names the rule, so the renderer no longer pastes it, and the step's instruction to print the gate is the one reference. This was a planner defect: the plan said "on demand" while the built card pasted the rule.
4. **The list in `approve-meaning` (owner: yes).** "Include each of these:" and a second list level.
5. **Levels of the lists (owner).** A second level is used for criteria items, the list in `approve-meaning` and the three answers of `research-needed`. It needs the parser to keep a nested line, which is one expression in `bin/lib/framework.mjs`, delivered as `trial/patch/00-nested-lists.patch`. **This departs from the confirmed meaning** ("the parser does not change"), on the owner's request and in the trial patch only; the proposal records it.

`build.mjs` now ends with one commit in the clone, so the executor's patch is the difference from it. Tasks 3.1 and 3.6 follow.

### Recheck

- Word comparison with the text before the layout: every earlier word present, in order.
- `check.mjs`: `688 sentences; 162 rows`, `0 problems`.
- The trial kit builds with patch 00. K's six checkers: `check-actions`, `check-records`, `check-session`, `check-interface` and `check-server` report 0 problems; `check-framework` has the one known failure.
- The card of `idea.research` no longer shows `evidence.experiments`.
- Sizes: 42,986, 27,179, 25,844 and 28,215 bytes; 124,224 in 5 parts.
- One run of the checkers was interrupted partway and repeated; no result depends on the interrupted run.

### Result

**Stable.** The launch of Change Execute stays held until the owner says go.

### Owner release

On 2026-11-20, after reading the four cards, the owner said "go". The hold on Change Execute ends. Execution starts in a fresh session at the tip that carries this record, inside the effect envelope of the design.
