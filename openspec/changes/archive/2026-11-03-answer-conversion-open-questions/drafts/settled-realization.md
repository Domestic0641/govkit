# Settled realization: answer-conversion-open-questions

The owner's answers to roadmap item A3, as text the executor applies. W is
`roadmaps/action-framework-conversion/workspace/`; K is `openspec-kit2/`.

Authority: the owner's walkthrough answers in planner session
`01a19d47-fa38-7480-9c6d-25ff823beb9f` (batches 1 to 4 and the replies after
them, 2026-11-02), then the plan confirmation in this change's planner
session: "Everything else ok", with the #4 amendment quoted in §3.

Conventions:

- **APPEND** means add the NEW text after the OLD anchor, separated by one
  space, in the same paragraph or line. **REPLACE** means replace the OLD
  string with the NEW string. Every OLD anchor below occurs exactly once in
  its file at the base (the planner checked them with `grep -cF`).
- Agent-read text (Purpose, steps, Definitions, Write rules, Statements,
  Summaries, template bodies) carries no dates, attributions or decision ids
  (HANDOFF §d, the agent-read text rule). Provenance goes only in Notes, Kit
  source, mapping rows, ledger notes and the records in §11.
- The provenance tag for every Notes, Kit source and mapping addition is
  `owner, 2026-11-02, A3` and is written as shown.

## 1. `idea.intent` (W/drafts/planning.md)

### 1.1 The decision boundary (B1 input, B1b H1; walkthrough #1)

In step 2 `develop-objective`, APPEND after
`alternatives and a recommendation wait for change.propose.`:

> Decide everything inside the owner's stated outcome and recommend a default for it; ask the owner only about choices that would change the objective's shape: its outcome, boundaries, done items or measures. Once the objective is clear, run `review-objective` and present one finished objective, with the recommended defaults, at `approve-and-pursue-now`.

In step 4 `approve-and-pursue-now`:

- REPLACE `and a materially different entry needs a new approval` with
  `and an entry whose outcome, boundaries, done items or measures differ needs a new approval`.
- APPEND after
  `the existing target takes the substance through its own governed update.`
  the §3.1 text and then:

  > After approval, correct anything inside the approved outcome, boundaries, done items and measures without a stop; stop again only for a change to one of them.

- REPLACE `or route the idea to an existing target instead of writing. Recommend one.`
  with
  `or route the idea to an existing target instead of writing; for an overlap with an item of another idea's sequence, withdraw this idea or split the work. Recommend one.`

Also in step 4, APPEND after the "After approval" sentence above:

> For an objective, the meaning `planning.protected-meaning` protects is this shape; its wording and the other details are the agent's under the approval, and the rule's new approval is needed for a change to the shape.

In step 5 `write-intent`, REPLACE
`` repair it only where the existing approval already covers that exact safe correction, otherwise return to `approve-and-pursue-now` for a new decision ``
with
`` repair it where the repair stays inside the approved outcome, boundaries, done items and measures; otherwise return to `approve-and-pursue-now` for a new decision ``,
and in its Blocked if line REPLACE
`cannot be reconciled by a covered correction or a new owner decision`
with
`cannot be reconciled by a correction inside the approved shape or a new owner decision`.

In step 6 `review-intent`, APPEND after
`No later review covers the intent, so this line is its fidelity proof.`:

> A correction made after the approval is checked against the approved outcome, boundaries, done items and measures, not against the earlier wording.

In W/drafts/rules.md, `planning.protected-meaning` Kit source (the line
after its `**Kit source:**`, line 166 at the base), append:
` Applied to idea.intent (owner, 2026-11-02, A3: B1 input, B1b H1): for an objective, the protected meaning is its shape (outcome, boundaries, done items, measures).`

### 1.2 Proportional spec reading (B1 card question; B1b report §6)

In step 1 `read-context`, REPLACE
`When a spec or an existing change bears on the objective, read its full text with scenarios rather than the inventory line.`
with:

> Read in full, with their scenarios, the specs and existing changes the objective rests on, rather than the inventory line; for a very large spec, read the requirements that match the objective with their scenarios, and say so.

### 1.3 PA20: what the Context contingency reads

In the Notes, REPLACE
`the contingency reads the coverage of the review line routed here (the review entry of the idea ledger or, for a line raised against the change, the change ledger's, pasted with the open items)`
with:

> the contingency reads the coverage on the review entry whose line was routed here, in the idea ledger or, for a line raised against the change, in the change ledger, pasted with the open items (owner, 2026-11-02, A3: audit-rerun PA20). The Context field names `idea-ledger` only because the schema's contingency form names one record; the form that names the routed entry in either ledger is schema wording for A4a

The Context field itself is unchanged: `framework.mjs`'s `check()` runs on
the drafts and accepts only `` by `<record>` › entry.property → … `` with one
catalogued record.

### 1.4 Notes

REPLACE
`Relationship to other ideas (related targets, merging, splitting, folding) is the routing layer's (owner, 2026-10-24);`
with
`Carrying a relationship to other ideas (related targets, merging, splitting, folding) is the routing layer's (owner, 2026-10-24), and the owner disposes an overlap with another idea's sequence at the approval stop (owner, 2026-11-02, A3): a withdrawal drops the idea and records nothing, and a split's planning operations are approved there; how a split is stated and carried to the other idea, and routing for every overlap scenario, are roadmap item A6's to design;`

Then, provenance:

At the end of the Notes' last paragraph (after
`The research report's conditional record on the Records line follows schema §11.`
— its one occurrence, in `idea.intent`'s Notes;
verify by position: it precedes `## idea.research`), APPEND:

> A3 (owner, 2026-11-02): the decision boundary in `develop-objective` and `approve-and-pursue-now` (B1 input, tested as B1b's H1, which kept it); proportional spec reading in `read-context` (B1b report §6); the objective-layer overlap dispositions at `approve-and-pursue-now` (walkthrough #4 as amended at A3's plan confirmation); PA20 above.

The executor checks `grep -cF` for that anchor first. If it is not exactly
one occurrence inside `idea.intent`'s Notes, append the sentence as a new
last line of `idea.intent`'s Notes instead.

## 2. `change.propose` (W/drafts/planning.md)

In step 5 `approve-meaning`, APPEND after
`The owner confirms exactly or revises.` the §3.2 text, and in its Ask
REPLACE
`or withdraw it because the objective or its solutions are unwise or unjustified. Recommend one.`
with
`or withdraw it because the objective or its solutions are unwise or unjustified; for an overlap the solution review found, the owner's disposition of it. Recommend one.`

In the Notes, REPLACE
`Overlap introduced by the solution, and routing to an existing target, are the routing layer's (owner, 2026-10-21/24).`
with
`` The owner disposes overlap introduced by the solution at `approve-meaning` (owner, 2026-11-02, A3); routing to an existing target, every write to another idea's records, and routing for every overlap scenario, including a change already written that a new idea then affects, are the routing layer's (owner, 2026-10-21/24; roadmap item A6). ``

At the end of `change.propose`'s Notes, add a new last line:

> A3 (owner, 2026-11-02): the solution-layer overlap dispositions at `approve-meaning` (walkthrough #4: "If decision to split then both should be updated or the sequenced idea should be marked withdrawn and superseded by two standalone ideas/changes").

## 3. Overlap with sequenced work (walkthrough #4, amended)

The owner's words. In the walkthrough: "ideally when the separate change was
planned from intent to proposal its overlap would have been flagged for
disposition. If decision to split then both should be updated or the
sequenced idea should be marked withdrawn and superseded by two standalone
ideas/changes." At the plan confirmation: "when a new idea is identified as
at the objective stage, the overlap should also be identified. And ideally,
Either at that point we would withdraw the new idea, recognizing that it's
already in a sequence, or we would decide that the two items should be split
and would approve the sequence of planning operations to achieve that."

### 3.1 At the objective (`idea.intent` step 4, inserted by §1.1)

> When the overlap is with an item of another idea's sequence, present it for the owner's disposition. Withdraw this idea, because the work is already sequenced there: the idea is dropped and nothing is recorded. Or split the work between them: the owner approves here the planning operations that achieve the split. How a split is stated and carried to the other idea is the routing layer's.

### 3.2 At the proposal (`change.propose` step 5)

> When `review-solution` found that the solution overlaps other work, present the overlap for the owner's disposition. For an overlap with an item of another idea's sequence, the dispositions are a split, so that both are updated, or withdrawal of the sequenced idea as superseded by standalone ideas or changes. How a disposition reaches the other work, and every other overlap scenario, are the routing layer's.

### 3.3 A sequence left with one item (`idea` item, Write rules, sequence entry)

APPEND after `so an item can be read as an observation.`:

> A sequence that a correction leaves with one item is no longer a sequence: idea.propose-sequence, re-entered on that correction, takes its single change route, the sequence entry is replaced (the artifact carries no sequence entry for a single change; the commits keep the earlier one), and the ledger's sequencing decision entry records the single change and why.

Authority: the owner's confirmation of the plan's point 1 ("A one-item
sequence stops being a sequence: its entry is replaced, git keeps the
history, and the ledger records a 'single change' decision").

At the end of `idea.propose-sequence`'s Notes, add a new last line:

> A3 (owner, 2026-11-02): on a correction that leaves one item, the single change route also replaces the sequence entry (`idea` Write rules); that route's Mutates and Records for it are A4a's to state.

### 3.3a The examples (K/templates/examples/)

- `idea-run.md` line 107: REPLACE
  `The sequence entry of version 2 is left as it was; the sequencing decision of the same day in the ledger says the work is now a single change (what becomes of a superseded sequence entry is an open question for the owner).`
  with
  `The sequence entry of version 2 is replaced: the artifact carries no sequence entry for a single change, the commits keep version 2, and the sequencing decision of the same day in the ledger says the work is now a single change and why.`
- `timeline.md` line 20: REPLACE
  `The sequence entry is not rewritten (what becomes of a superseded sequence entry is an open question for the owner).`
  with
  `The sequence entry is replaced: the artifact carries none for a single change, and the commits keep the earlier one.`
- `idea/sequence.md` leading comment: REPLACE
  `the ledger records that, this entry does not change on its own (what becomes of a superseded sequence entry is an open question for the owner).`
  with
  `the ledger records that, and this entry was then replaced, since the artifact carries no sequence entry for a single change; the commits keep it, and it is shown here as approved.`

## 4. The idea-ledger review `subject` (walkthrough #5, HANDOFF #13)

- W/drafts/planning.md, `idea-ledger` Write rules: REPLACE
  `(intent, research, sequence, meaning)` with
  `(intent, research, sequence, proposal and design)`.
- K/templates/idea-ledger/review.md line 16: REPLACE
  `subject: intent | research | sequence | meaning` with
  `subject: intent | research | sequence | proposal and design`; and in its
  leading comment (line 1) REPLACE
  `Properties: subject (intent | research | sequence | meaning)` with
  `Properties: subject (intent | research | sequence | proposal and design)`.
- K/templates/examples/idea-ledger-run.md line 204 and
  K/templates/examples/idea-ledger/review.md line 18: REPLACE
  `subject: meaning` with `subject: proposal and design`.
- Unchanged: every "Class and reach" line and the reach layer list
  (`objective | research | sequence | meaning | plan | delivery`): `meaning`
  there names the layer a correction reaches, not the subject reviewed.
- Unchanged: `framework.md` line 1453 (A4a adopts the drafts into it).

## 5. `project.context` (HANDOFF #19)

In W/drafts/planning.md, `project.context` Definition, REPLACE the last
paragraph
`Do not copy the context or its rules into the conversation or into any entry; summarize relevant findings without reproducing private context or rules. Nothing from the context, rules or guidance is copied verbatim into an artifact, an implementation file, a spec or a summary unless the owner separately asks for that content.`
with:

> Do not copy the context, its rules or its guidance into the conversation, an entry, an artifact, an implementation file, a spec or a summary unless the owner separately asks for that content; summarize relevant findings without reproducing private context or rules.

In its Kit source, REPLACE the sentence pair beginning
`Conflict, for the owner: the planning text forbids copying` and ending
`is the owner's to settle.` with:

> Conflict settled (owner, 2026-11-02, A3): one rule with the frame's exception; the owner's separate request permits copying, and nothing else does.

## 6. `blocked-route` (W/drafts/frame.md; HANDOFF #18)

REPLACE
`Return through it only when one exact owner decision or one concrete blocker remains; otherwise finish the action.`
with:

> Return through it only when one concrete blocker remains; when one owner decision or permission is all that remains, the action stops at its step, asks the owner and continues with the answer. Otherwise finish the action.

In its Kit source, REPLACE the sentence pair beginning
`Conflict, for the owner: G80 returns through the blocked route` and ending
`is the owner's to settle.` with:

> Conflict settled (owner, 2026-11-02, A3): G55's reading. G80's "one exact owner decision" is not carried; a lone remaining owner decision is a stop in the action, not the blocked route. Which steps may stop for it, beyond those with a Stop field, is schema wording for A4a.

In W/drafts/frame.mapping.md:

- append to the last cell of the `blocked-route` Statement row (line 13):
  `; A3 (owner, 2026-11-02): G55's reading, G80's "one exact owner decision" not carried`;
- in the PA14 `blocked-route` row (line 89), REPLACE
  `the return condition (G80)` with
  `the return condition (G80, narrowed at A3 to one concrete blocker)`.

## 7. `worker` profile (W/drafts/frame.md; walkthrough #7, HANDOFF #16)

In the Definition, APPEND after
`are the planner's or the owner's call in their own Profile fields.`:

> It is the cheap delegated worker for research and discovery: work handed to it keeps search output out of the planner's context, and it runs at the worker role's model.

In its Kit source, append: ` Explorer question (STATUS Q6 of 2026-10-18): no new profile; research.execute on this profile is the explorer, and its model is a model-role choice (owner, 2026-11-02, A3).`

## 8. The `verify-units` fold (HANDOFF #10)

- W/drafts/frame.md, `change-ledger` Write rules: APPEND after
  `Evidence entries. Record actual automated checks and real-use observations per task proof: command or observation, result, path or commit, limitation.`:

  > The verification of a task's result against its task and proof (`verify-units`) is the Verification section of that task's evidence entry, written in the same run and the same commit as the evidence.

- K/templates/change-ledger/evidence.md: after the `## Limitation` heading
  (the file's last line), add a blank line and:

  ```
  ## Verification
  The result of verifying this task's result against its task and the proof it names: pass, or what failed and what was reworked. Written in the same run and the same commit as this entry.
  ```

  and in the file's leading comment, before `Replace each instruction line with the content.`, add:
  `Verification section added 2026-11-02 (A3, owner: the verify-units result folds into the evidence entry).`
- K/templates/examples/change-ledger/evidence.md (the one-entry example):
  after its `## Limitation` section (the file's end), add a blank line and:

  ```
  ## Verification
  Pass. The result was checked against task 2 and its proof after the second run at `d8e4f21`: the claim holds within the tested conditions, and the failed first run is preserved as recorded under Result.
  ```

  The run example `K/templates/examples/change-ledger-run.md` is left to
  A1b with the action, and so is `K/templates/examples/timeline.md` entry
  11 (line 28), which describes that run's review entry.
- W/drafts/frame.mapping.md, the `change-ledger` Write rules row for evidence
  (line 34, "Write rules: evidence, acceptance, completion entries"): append
  to its last cell `A3 (owner, 2026-11-02): the verify-units result is the evidence entry's Verification section`.
- Not changed: `framework.md`'s `change.execute` and the run example. A1b's
  execute drafting applies the fold to the action.

## 9. Unconfirmed defaults (HANDOFF #15)

### 9.1 `integrate-paths` becomes a command

- W/drafts/frame.md, under `# Commands`, insert between `## integrate ·
  Integrate` and `## model-roles · Model roles`:

  ```
  ## integrate-paths · Integrate paths

  **Kind:**
  helper

  **Status:**
  draft

  **Definition:**
  Run read-only by `change.complete`'s completion and by `integrate`, and callable on its own. Reports the literal repository-relative paths integration checks for an accepted completion tip, from the planning base, the completion tip and the qualified default, including both sides of renames and deletions. The caller passes every reported path unchanged and computes no Git paths itself.

  **Effects:**
  Read-only; none.

  **Kit source:**
  `conversion/frame/distillation.md` G39 (R398, R497, R499, R530); `conversion/frame/catalogue-additions.md` `command:integrate-paths`. Callable on its own (owner, 2026-11-02, A3; reverses mapping Q2's "kept as text").
  ```

- W/conversion/frame/catalogue-additions.md: after the `## command:integrate`
  item, add:

  ```
  ## command:integrate-paths

  **Kind:** helper (read-only; run by `change.complete`'s completion and by `integrate`, and callable on its own). Declared 2026-11-02 (A3, owner: callable on its own; mapping Q2).

  **Definition.** The kit's `./osgk integrate-paths --tip <C> --base <B> --expected-default <T> --json`: reports the literal paths integration checks, both sides of renames and deletions; the caller passes every path unchanged.

  **Rows.** R398, R497, R499, R530 (their destination stays `command:integrate`; this item names the report they describe).
  ```

- W/drafts/frame.mapping.md: add a Commands table row after the `integrate`
  row, in that table's column layout:
  `` `integrate-paths` `` | Definition, Effects | G39 | R398, R497, R499, R530 | Declared at A3 (owner, 2026-11-02); the rows stay at `command:integrate`.
  In the `integrate` row (line 57), REPLACE
  `` `integrate-paths` kept as text (confirmed, see open questions) `` with
  `` `integrate-paths` declared as its own command at A3 (see open questions) ``.
  Replace the whole Q2 bullet (line 116) with:
  `` - **Q2. `integrate-paths` (decided 2026-11-02, A3: callable on its own).** The read-only report `integrate` takes its paths from (G39: R398, R497, R499, R530) was first kept as text in `integrate`'s Definition. The owner chose to make it callable on its own, because today's Change Complete calls it separately; it is declared as the command `integrate-paths`, and the rows stay at `command:integrate`. ``
- No ledger row is re-pointed.

### 9.2 Confirmed as drafted

Record only (§11): idea kind and likely owner left out; no "proposed" item
status; the launch confirmation setting is install-time (frame for-owner
A1); `build.coding` Applies `pasted` (frame mapping Q6).

### 9.3 R44, R183, R198

- **R44** (W/drafts/change.md, `change` Write rules, specs paragraph):
  APPEND after
  `a statement the written specs show wrong is an open line reaching the meaning.`:

  > A delta is removed only under an approved meaning correction whose design now states that every accepted behaviour contract is preserved, and the change ledger records the prior and the new classification.

  W/conversion/change/ledger.md row R44: append to its last cell
  `; A3 (owner, 2026-11-02): the authority condition and the recorded prior and new classification carried in the change item's specs paragraph`.
- **R183** and **R198**: already carried, no edit.
  `verification.proportionate-tests` "Cheap checks stay light" names
  "universal tier"; `evidence.experiments` "Check the scored route" says
  setup checks, like excluded pilots, are not scored observations. §11
  records this.

## 10. PA33 and PA32

### 10.1 PA33: a deferrable design question (W/drafts/change.md, `change` Write rules)

- Proposal and design entries: APPEND after
  `The proposal and design record the approach whole, as approved.`:

  > A design open question that can wait for delivery names the task that depends on it and is answered on that task.

- Tasks entry: APPEND after
  `It never encodes review, finding decisions, owner acceptance, completion, archive or sequence transitions as incomplete tasks.`:

  > A task that depends on a deferred design open question names it and answers it within the approved meaning, recording the answer in its evidence; an answer that would change the meaning is an open line reaching the meaning.

- In the `change` Kit source, append: ` PA33 (owner, 2026-11-02, A3; STATUS decision of 2026-10-25: "A deferrable design open question is answered on the task that depends on it").`

### 10.2 PA32: support material is already carried

The text is in all four places the audit named: `research` Write rules
(W/drafts/planning.md), `change` "Support material." (W/drafts/change.md),
K/templates/research/report.md (the support-files line), and
`records.privacy` "Support material too." (W/drafts/rules.md). The owner
confirmed the recommendation. Edits:

- `records.privacy` Kit source: REPLACE
  `(remediation R1+R5, owner decision of 2026-10-27 on support material; agent wording, draft)`
  with
  `(remediation R1+R5, owner decision of 2026-10-27 on support material; wording confirmed by the owner, 2026-11-02, A3: audit-rerun PA32)`.
  If that OLD string does not occur exactly once, append the confirmation
  clause to the end of the Kit source instead.
- `research` Kit source (W/drafts/planning.md, the `research` item's Kit
  source line, line 400 at the base): append
  ` Confirmed by the owner, 2026-11-02 (A3: audit-rerun PA32).`

## 11. Preamble topics (B1 card questions; W/drafts/frame.md, W/drafts/change.md)

### 11.1 Layout lines

- W/drafts/frame.mapping.md, the `blocked-route` layout row (line 14):
  REPLACE `Layout: Status, Statement, Kit source (assumption A10)` with
  `Layout: Status, Summary, Statement, Kit source (assumption A10; Summary added at A3)`.
- W/drafts/frame.md `# Preamble` intro: REPLACE
  `Stated once for every action and never per action: the default `blocked` route, the context rules, the batching rule for owner asks and the record header.`
  with
  `Stated once for every action and never per action: the default `blocked` and `findings` routes, the context rules, the batching rule for owner asks, the record header, how to work an action and how to read a step.`
  and REPLACE `Each topic carries Status, Statement and Kit source` with
  `Each topic carries Status, Summary, Statement and Kit source`; append to
  that paragraph: ` The Summary line (A3, owner 2026-11-02) is the topic in one line, like a rule's Intent, so a card can list topics briefly.`
- W/drafts/change.md `# Preamble` intro: REPLACE
  `Layout as the frame's: Status, Statement, Kit source.` with
  `Layout as the frame's: Status, Summary, Statement, Kit source.`, and REPLACE
  ``The frame drafted the other three topics (`blocked-route`, `context-rules`, `record-header`) in `drafts/frame.md`; this topic is the fourth,`` with
  ``The frame drafted the other six topics (`blocked-route`, `context-rules`, `record-header`, `findings-route`, `how-to-work`, `how-to-read-a-step`) in `drafts/frame.md`; this topic is the seventh,``.

### 11.2 Summary fields

In `# Preamble` only (not the `## record-header` command under `# Commands`, which shares the heading), insert after each topic's `**Status:**` value line, as a blank line then:

- `blocked-route`: `**Summary:**` / `Every action's one default route to review.dispose, taken when a concrete blocker stops progress.`
- `context-rules`: `**Summary:**` / `Read every input from the repository at the observed commit, never from memory; a route carries only what its Information names.`
- `record-header`: `**Summary:**` / `The key: value header the record-header helper writes at the top of every entry.`
- `open-items` (W/drafts/change.md): `**Summary:**` / `The open lines routed to this action, pasted with it and applied as its own findings.`

### 11.3 New topics (W/drafts/frame.md, appended at the end of `# Preamble`, before `# Rules`)

Each in the layout above:

```
## findings-route · Default findings route

**Status:**
draft

**Summary:**
Every action's one default route to review.dispose, taken when its review entry has an open line.

**Statement:**
Every action has one default `findings` route, a re-route to `review.dispose`, stated here once. Consecutive review steps run as one batch. An `open` line stops the procedure at the first non-review step after it, and the findings route leaves there; the agent does not carry a known prior finding into an approval or a write. No terminal route is taken while a line is open. Local findings never interrupt: they are corrected in place and the line is marked `corrected`. `review.dispose` receives the whole review entry, so a batch's open lines are disposed together.

**Kit source:**
Schema §3 (review: batches and interruption), §3a, §6 (the default `findings` route) and invariant 14. Added as a preamble topic at A3 (owner, 2026-11-02; B1 card question: the default route and the open-line stop had no topic).

## how-to-work · How to work an action

**Status:**
draft

**Summary:**
The order of work for any action: rules, procedure, entries, route.

**Statement:**
1. Read the always-on rules first.
2. Follow the procedure step by step. At each step, check the rules and facts it references.
3. Write each entry under its template, with the header the `record-header` topic describes.
4. Finish by taking the route the procedure selects.

**Kit source:**
The "How to work this action" text B1b accepted (`openspec/changes/archive/2026-10-29-runtime-card-efficiency/cards/baseline-v2.md`), without its card-layout pointers, which are C1's. Added at A3 (owner, 2026-11-02; B1 card question: text written only for the card needs a design source).

## how-to-read-a-step · How to read a step

**Status:**
draft

**Summary:**
What each step type and step field means; the glossary for agents.

**Statement:**
Each step in a procedure has a type, a label, a sentence and fields.
Step types:
- **observe** reads something and changes nothing.
- **judge** applies rules to facts and settles something. Without `Options` it develops content, usually with the owner; with `Options` it chooses among them.
- **review** checks the output of earlier steps and adds its line to the action's review entry. It has no Options and no Stop: it reports, and `review.dispose` decides.
- **act** changes the working tree as the action's work (writing an artifact in place, implementation). It never commits.
- **delegate** hands a bounded task to another session and waits for its return.
Fields:
- `Ref`: the facts, rules and helpers the step uses, by id; a `Ref` of `steps` names an earlier step. A helper is a command the step may run to read a fact.
- `Of`: the earlier steps whose output a review checks.
- `Against`: the catalogue entries the product is checked against.
- `Produces`: the record entry the step drafts or writes.
- `Mutates`: what changes, as a class.
- `Options`: the possible answers.
- `Stop`: `always`, or `only if <condition>`.
- `Ask`: what the owner is asked: approve an entry or thing, choose among options, or answer a question.
- `Blocked if`: a condition that takes the blocked route.
- `Invokes`: the worker action a delegate step starts; each unit it opens starts the worker with the worker's own Context.
- `Passes`: the information handed to the worker.
- `Expects`: the drafts the worker leaves.
- `Then`: what the action does with the worker's result.
An action's Notes and every Kit source are provenance for maintainers; they are not part of what the agent runs and are not rendered for it.

**Kit source:**
The "How to read a step" text B1b accepted (`cards/baseline-v2.md` in the archived runtime-card-efficiency change), which quotes schema §3 and §4; the `delegate` type and its four fields are added from schema §3 (`delegate`), since this topic covers every action; the last sentence answers the B1 card question whether Notes are for the agent. Added at A3 (owner, 2026-11-02; B1 card questions: a design source for card-only text, and a glossary of step types and fields).
```

### 11.4 Mapping rows

W/drafts/frame.mapping.md, `## Preamble` table: add one row per new topic,
in that table's column layout, with groups `—`, rows `—` and the note
`A3 (owner, 2026-11-02): B1 card question; source as the topic's Kit source`;
and one row `Summary (all topics)` with the note
`A3 (owner, 2026-11-02): one-line summary field, B1 card question`.

## 12. Infrastructure open questions (K/docs/infrastructure-requirements.md; HANDOFF #17)

REPLACE the three numbered items under `## Open questions` with:

```
All three were answered on 2026-11-02 (owner, conversion roadmap item A3):

1. Research gets a freshness check only. It is evidence, not approved
   meaning: every action re-reads it on entry and revalidates it as input
   (`idea.research`, `change.propose`'s `what-solution`).
2. No separate approval. An idea is integrated by the owner's approval of
   its objective at `idea.intent`.
3. Overtaken. A roadmap is an idea with a sequence entry, and each idea has
   one ledger (`ideas/<slug>/ledger.md`); there is no separate roadmap
   ledger.
```

## 12b. Overlap and the explorer in the kit docs

- K/docs/infrastructure-requirements.md: after the bullet "Overlap is
  checked at two layers", whose last line ends
  `target and writes the absorbed disposition. (decided)`, add a new bullet:

  ```
  - **Overlap with sequenced work is the owner's to dispose** at the
    approval stop of either layer: at the objective, withdraw the new idea
    (nothing is recorded) or split the work; at the proposal, split so that
    both are updated, or withdraw the sequenced idea as superseded by
    standalone ideas or changes. How a disposition reaches the other work,
    and routing for every overlap scenario, including a change already
    written that a new idea then affects, are the routing layer's.
    (owner, 2026-11-02)
  ```

- K/docs/context-transitions.md:
  - row 3, REPLACE `explorer: open (Q3)` with
    `explorer: the worker profile; its model is a model-role choice`;
  - Q3, REPLACE `  The kit has no explorer role.` with
    `  The kit has no explorer role. *Answered (owner, 2026-11-02, A3): no explorer profile; research and discovery go to the cheap delegated worker (research.execute on the worker profile), and its model is a model-role choice.*`

- K/docs/infrastructure-requirements.md line 25: REPLACE
  `reviewer, explorer, worker` with `reviewer, worker`.

## 12a. Mapping files (W/drafts/planning.mapping.md, W/drafts/change.mapping.md)

- `planning.mapping.md`: after the line
  `A2 (clean-planning-mapping, 2026-11): PA16 rows moved to Part A (G91–G93), the review steps and review records traced, Part F cites the AU12 rows.`,
  add a blank line and:

  > A3 (answer-conversion-open-questions, owner 2026-11-02): owner answers, not new rows. `idea.intent`: `read-context` (proportional spec reading), `develop-objective` and `approve-and-pursue-now` (the decision boundary, B1b H1; overlap with another idea's sequence flagged for the owner's disposition), `write-intent` and `review-intent` (repairs inside the shape), Notes (PA20, routing). `idea.propose-sequence` Notes (a one-item sequence). `change.propose` `approve-meaning` and Notes (overlap flagged for the owner's disposition). Write rules: `idea` (sequence entry replaced), `idea-ledger` (`subject` proposal and design). `project.context` (one rule). `research` Kit source (PA32 confirmed). The STATUS decision log of 2026-11-02 is the source.

- `change.mapping.md`: immediately before the `## change.write` heading, add:

  > A3 (answer-conversion-open-questions, owner 2026-11-02): owner answers, not new rows. `change` Write rules: the specs paragraph restores R44's authority condition and recorded classification; PA33 adds the deferred design question to the proposal and design and tasks rules. The `open-items` preamble topic gains a Summary, and the Preamble intro names the frame's six topics. The STATUS decision log of 2026-11-02 is the source.

  followed by a blank line.

## 13. Records (W)

### 13.1 STATUS.md decision log

Append one entry at the end of `## Decision log` (after the entry beginning
`- 2026-10-27 (owner): the browser tool`, before
`## Open questions (asked 2026-10-18)`):

```
- 2026-11-02 (owner; conversion roadmap item A3, change
  `answer-conversion-open-questions`; walkthrough in planner session
  `01a19d47`, plan confirmed in the A3 planner session): **the A3 answers.**
  (1) Objectives: the owner approves the shape (outcome, boundaries, done
  items, measures); the agent decides the rest with recommended defaults;
  one stop after `review-objective`; again only for a shape change (B1b H1);
  `write-intent` repairs inside the shape without a stop; for an objective,
  the meaning `planning.protected-meaning` protects is its shape.
  (2) `blocked-route`: G55's reading; a lone owner decision is a stop
  (which steps may stop is A4a's schema wording).
  (3) `project.context`: one rule with the owner's-request exception.
  (4) Overlap is flagged for the owner's disposition at the objective and
  at the proposal; at the objective, withdraw the new idea (it is dropped
  and nothing is recorded) or split, with the planning operations approved
  there; at the proposal, split (both updated) or withdraw the sequenced
  idea as superseded by standalone ideas or changes; a sequence left with
  one item becomes a single change and its sequence entry is replaced. How
  a disposition is stated and carried to the other work, and routing that
  accounts for every overlap scenario (including a change already written
  that a new idea then affects), are roadmap item A6's to design; A3 writes
  no mechanics for them. (5) The idea-ledger
  review `subject` is `proposal and design`, as on the change ledger. (6)
  The `verify-units` result is the evidence entry's Verification section,
  same run and commit (for A1b). (7) Explorer: no new profile; research and
  discovery go to the cheap delegated worker (`research.execute`, `worker`);
  the model is a model-role choice. (8) Defaults: kind and likely owner and
  the "proposed" status left out; launch setting install-time; `build.coding`
  pasted; `integrate-paths` callable on its own; R44 restored (R183, R198
  were already carried). (9) Infrastructure questions closed: research
  freshness only; integration at objective approval; roadmaps are ideas with
  a sequence, one ledger per idea. (10) Research is proportional at both
  ends and its reports are verified against the plan, as drafted; plan
  writing needs no separate route back to research, because a blocking gap
  already routes there. (11) Card questions: a Summary field on preamble
  topics; topics for the findings route, how to work an action and how to
  read a step (the glossary); Notes are provenance, not rendered; always-on
  rules stay on the card (H3); `idea.intent` reads specs proportionally;
  `idea.summary`'s existing definition kept; H7 (structured serving) moves
  to C1. (12) PA20: the routed review entry in either ledger (the field's
  one-record form is A4a's schema wording); PA32 confirmed as drafted; PA33
  written into the design and tasks rules. (13) The three readings (#20,
  #21, #28) are A3's Human Acceptance. HANDOFF #14 stays with A1 and A4.
```

Also in `## Open questions (asked 2026-10-18)`, REPLACE
`except Q6 (explorer profile), still open; kept for` with
`and Q6 (explorer profile) on 2026-11-02 (A3: no new profile); kept for`.

Add a section after `## Remediation R3 (2026-11, roadmap item A2)` and its
paragraph:

```
## Owner's open questions (2026-11, roadmap item A3)

Change `answer-conversion-open-questions`. Answered HANDOFF §c items 10,
12, 13 and 15 to 19, the B1 card questions and audit-rerun PA20, PA32 and
PA33 (decision log, 2026-11-02), and raised item 41 for A6; the drafts, templates and
infrastructure open questions carry the answers. Items 20, 21 and 28 are the
owner's readings at A3's acceptance. Item 14 stays with A1 and A4.
```

### 13.2 HANDOFF.md §c

At the end of items 10, 12, 13, 15, 16, 17, 18 and 19, append
` *Answered 2026-11-02 (A3; STATUS decision log).*`. At the end of items 20,
21 and 28, append ` *A3's Human Acceptance readings.*`. Item 14 is unchanged.

Also in HANDOFF.md:

- §b, the Frame line: REPLACE
  ``the preamble topics `blocked-route`, `context-rules`, `record-header`;`` with
  ``the preamble topics `blocked-route`, `context-rules`, `record-header`, `findings-route`, `how-to-work`, `how-to-read-a-step`;``
  and REPLACE `` `integrate`, `model-roles` `` with
  `` `integrate`, `integrate-paths`, `model-roles` ``.
- §c, after item 40 (the last numbered item before `## d.`), add:

  ```
  41. **Overlap routing for every scenario (owner, 2026-11-02, A3).** The owner disposes overlap with sequenced work at the objective (withdraw the new idea, nothing recorded; or split) and at the proposal (split, both updated; or the sequenced idea withdrawn and superseded). How a disposition is stated and carried to the other work, and routing that accounts for every scenario, including a change already written that a new idea then affects, are not drafted, nor what a superseded idea's withdrawn disposition records about what supersedes it. Recorded: STATUS decision log 2026-11-02 (4). Takes it: A6.
  ```

### 13.3 For-owner sheets

Append ` *Decided (owner, 2026-11-02, A3): <result>.*` to:

- W/conversion/planning/for-owner.md, the "Feature/bug kind" and the
  "Proposed" item status bullets under "Drops": result `left out`.
- W/conversion/frame/for-owner.md, templates question 2 (line 102, after
  `The example leaves it as approved and lets the ledger say it is superseded.`):
  result `replaced; the artifact carries no sequence entry for a single change, and the examples now show it`;
  propagation item 7 (line 127, after
  ``say if `proposal and design` should replace `meaning` there too).``):
  result `proposal and design replaces meaning`.
- W/conversion/frame/for-owner.md, item A1: result `confirmed, install-time`;
  the "Pending you" paragraph (line 133): result
  `support material confirmed as drafted; the intent summary keeps idea.summary's existing definition; superseded sequence entry per the A3 overlap decision; subject is proposal and design`.
  Leave the `proposal.md` front matter clause as it is: A3 does not answer it.
- W/conversion/change/for-owner.md, the three "Light" sub-bullets: R44's
  result `restored in the change item's specs paragraph`; R183's and R198's
  result `already carried (verification.proportionate-tests; evidence.experiments)`.
- W/drafts/frame.mapping.md Q6: result `pasted`.

## 14. What does not change

`openspec-kit2/framework.md`, the schema, `bin/`, the roadmap files, the
audit files, every ledger row except R44's note, the examples except the
two `subject` lines, the one-entry evidence example and the three sequence
passages in §3.3a, and every item §1 to §13 does not name. A3 drafts no
route, Option or record for carrying an overlap disposition to other work:
that is roadmap item A6's.

## 15. Change Review round 1 corrections

Each OLD string occurs once at `48d3d7fd`. Agent-read text is unchanged:
all four edits are in mapping cells or records.

### 15.1 W/drafts/frame.mapping.md, `blocked-route` duplicates-cut row, last cell

REPLACE:

> **Conflict, for the owner:** G80 "Return through it only when one exact owner decision or one concrete blocker remains" against G55 "distinct from a stop, where one named owner permission or material decision is the remaining condition"; both kept, recorded in the Kit source

WITH:

> **Conflict settled (owner, 2026-11-02, A3):** G80 "Return through it only when one exact owner decision or one concrete blocker remains" against G55 "distinct from a stop, where one named owner permission or material decision is the remaining condition"; G55's reading is kept and G80's "one exact owner decision" is not carried, recorded in the Kit source

### 15.2 W/drafts/planning.mapping.md, `project.context` duplicates-cut row, last cell

REPLACE:

> **Conflict, for the owner:** G71 "do not copy them … into any entry" (no exception) against frame G35 "Nothing … is copied verbatim into an artifact, an implementation file, a spec or a summary unless the owner separately asks for that content"; both kept as the Definition's last paragraph, recorded in the Kit source

WITH:

> **Conflict settled (owner, 2026-11-02, A3):** G71 "do not copy them … into any entry" (no exception) against frame G35 "Nothing … is copied verbatim into an artifact, an implementation file, a spec or a summary unless the owner separately asks for that content"; one rule with frame G35's exception, the Definition's last paragraph, recorded in the Kit source

### 15.3 W/drafts/frame.mapping.md, `change-ledger` row, last cell

REPLACE `Departure D3 A3 (owner, 2026-11-02):` WITH `Departure D3; A3 (owner, 2026-11-02):`.

### 15.4 W/STATUS.md, A3 decision-log entry item (6)

REPLACE `same run and commit (for A1b).` WITH:

> same run and commit (for A1b, which also brings the task 2 evidence entry in `openspec-kit2/templates/examples/change-ledger-run.md` and entry 11 of `openspec-kit2/templates/examples/timeline.md` into line with it).
