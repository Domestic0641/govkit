# Tasks

Short names as in `design.md`: K is `openspec-kit2/`, F is
`K/framework.md`, S is `K/schema/action-schema.md`, RM is
`K/docs/rule-mechanics.md`, CW is `K/docs/card-weight.md`, and INV is
`roadmaps/action-framework-conversion/workspace/conversion/mechanics/`.
Run every command from this change's worktree. Record results in
`evidence.md` in this folder. "The checker is clean" means that, from K,
`node bin/check-framework.mjs` prints only `ok` lines and
`node bin/check-server.mjs` prints `0 problems`. The conditions under
which work stops and returns to the planner are in design, "When execution
returns to the planner".

## 1. Start state and an early projection

- [x] 1.1 Record the start state in `evidence.md`: branch, HEAD, a clean
  K, the checker's output (41 `ok`, no failure; `0 problems`), and the
  output of `node openspec/changes/weight-design-catalogue/evidence/planning-card-sizes.mjs openspec-kit2`.
  Proof: the outputs are recorded and the card sizes equal the table in
  design, "Planning measurements". Any other result stops the work and
  goes to the planner.
- [x] 1.2 Write `evidence/project-cards.mjs` as design D7 defines it: for
  each action the full card and the repeat card, the static rule text, and
  the designed and full totals for the reference small change. It reads K
  and writes nothing. It takes an option that applies a list of planned
  `Applies` values without editing F. Proof: run on the base with no
  option, its always-on and per-card figures agree with
  `planning-card-sizes.mjs`; the output is recorded.
- [x] 1.3 Run it on the base with the planned values of design D2 (every
  rule that is `linked` at the base as `pasted`). Proof: the designed total is recorded and is at least a
  quarter below 1,247,017 bytes. If it is not, stop and return to the
  planner (design D7, "If a figure surprises").

## 2. The v1 baseline (design D1)

- [x] 2.1 Write `evidence/session-weight.mjs` as design D1 defines it. It
  reads only the session files named as arguments, and prints for each
  session its id, start time, model and reasoning level, its instruction
  bytes in the four classes with the repository path of each instruction
  file read, and its tokens by class with the request count, the largest
  request and the compaction count. It prints no message text. Proof: run
  on this change's own planner session record, it prints a plausible
  table; its output holds no message text.
- [x] 2.2 Select the small change and the improvement capture by D1's two
  rules. Record in `evidence.md` the candidates considered (for the
  change, the three smallest that qualify), the pick and its reason, and
  for the pick the session files with the workflow each ran, including
  the session that began the change's Initiate before its workspace
  existed and the message times that bound its counted part. Proof: both
  picks are recorded, or the exact shortfall is, with the most complete
  run taken instead. Only folders and records of this repository's
  sessions were opened.
- [x] 2.3 Measure both runs with the script and record the tables and the
  run totals in `evidence.md`, with what the records could not show.
  Count the Static class by D1's rule when the record lacks the system
  prompt, and mark it "derived". State the span each total covers, and
  whether the comparable v2 total must leave out `idea.intent` and
  `change.propose` (design D1, "The same span on both sides"). Proof: Automated Evidence 2's
  expected result, apart from CW's summary, which task 8.3 writes.

## 3. Rule delivery in the schema, and the `Applies` values (design D2, D3)

- [x] 3.1 Add S §8b "Rule delivery" after §8a: the table of the three
  places; the seventeen static items and what stays on the card; full
  text once per session for a `pasted` rule, how the command knows, and
  the heavy default; printing a rule again; the three-part test for `linked` and how
  a `linked` rule names its command. State that W2 builds the rendering.
  Give the owner's direction and B1b as provenance, in the form S uses.
  Proof: the section says everything design D2 and D3 decide and nothing
  they do not; the checker is clean.
- [x] 3.2 Make S agree: §2's rows for Rules, Facts and Commands; §8's
  Rules row (the three `Applies` meanings); invariant 9 if its wording
  names how a rule is shown. Proof: no sentence of S says a `linked` rule
  is "referenced by id and location" or that every helper Definition is
  shown whole; the checker is clean.
- [x] 3.3 In F, change `Applies` from `linked` to `pasted` on each of the
  16 rules marked `linked` at the base that a step cites. Leave
  `sessions.from-a-follow-up` and `sessions.another-repository` as they
  are until task 4.6 tests them. Leave `docs.agent-instructions` as it
  is. Record in `evidence.md` a
  table of every rule that is not always-on: its value at the base, its
  value now and one line of reason. Update the clause of the `follow-ups`
  topic's Kit source that says a paragraph "is not in the instruction
  file", naming design D2. Proof: 16 rules changed and 2 stayed, or the
  table explains each difference; the checker is clean; every
  card's rendered size is unchanged from task 1.1, because the renderer
  prints both values in full.
- [x] 3.4 Add helper `rule` to F's Commands in its alphabetical place:
  Kind `helper`, Status `draft`, a Definition that opens with the
  not-built paragraph of design D6 and then says what it prints and its
  call form, Effects "None.", and a Kit source naming W1 and design D3.
  Proof: the checker is clean.
- [x] 3.5 Add to F's opening paragraph on commands the sentence of design
  D5, "The command must say it": a command prints, at use, the part of its
  Definition that a card does not show and the text of each rule it
  delivers. Proof: the sentence is there once; the checker is clean.

## 4. How-to text moved into the commands (design D4)

- [x] 4.1 Add a sentence mode to `evidence/project-cards.mjs` (or a small
  script beside it): it splits the Statements of `follow-ups`,
  `open-items`, `sessions.launches` and `sessions.cleanup` into sentences
  at the base and at the working tree, reads `mechanics-mapping.md`, and
  lists every base sentence that is neither unchanged in its rule nor a
  mapping row whose destination text is in F. Proof: run before any move,
  it lists nothing.
- [x] 4.2 `follow-ups` (F:168) and command `follow-up` (F:3726): apply
  D4's test to every sentence, move each how sentence, and write its row
  in `mechanics-mapping.md`. Give `follow-up` a first paragraph that
  follows design D5. Proof: the sentence check lists nothing; the checker
  is clean; every paragraph lead that still has judgment under it is
  still there.
- [x] 4.3 `open-items` (F:141): the same, with only the catalogued
  commands the topic names as destinations. S §6b is not a destination,
  and S §6b is not edited. A how sentence that no catalogued command
  carries stays, and is noted in the mapping as kept. Proof: as 4.2. The checker's render
  check on the open-items Summary and Statement still passes.
- [x] 4.4 `sessions.launches` (F:1753) with commands `session` (F:4052)
  and `session-launch` (F:4244): the same. The table "Who approves which
  launch", "The model", "The launch setting" and "No setting covers
  authority" are judgment and stay. Proof: as 4.2.
- [x] 4.5 `sessions.cleanup` (F:1924) with commands `branch-cleanup`
  (F:3674), `integrate` (F:3797) and `session`: the same. What is removed
  without asking, what needs the owner's answer and what is never removed
  are judgment and stay. Proof: as 4.2.
- [x] 4.6 Apply D2's three-part test to `sessions.launches`,
  `sessions.cleanup`, `sessions.waiting`, `routing.close-with-a-trace`,
  `review.correction-routing`, `sessions.from-a-follow-up` and
  `sessions.another-repository` as they now read. For one that passes,
  set `Applies: linked`, add the "Delivers." sentence naming the rule and
  the moment to the delivering command's Definition, and name the command
  in the rule's "What carries it" paragraph, adding the paragraph where
  the rule has none. One that fails is `pasted`; for the two rules no step
  cites, add no step citation (design D2, "The two rules no step cites").
  Record each result and its reason in the table of task 3.3, with the
  count of rules that ended `linked`. List any other rule that seems to
  qualify, and do not change it. Proof: each of the seven has a recorded
  result against each part of the test; every `linked` rule and its
  command name each other; the checker is clean.

## 5. The helper candidates (design D6)

- [x] 5.1 Start `catalogue-map.md` with the 18 candidates of RM, "Future
  helper candidates". For each, record its J32 state (INV `helpers.md`,
  `decisions.md` J32), the rows of INV `homes.md` that use it, and its
  disposition by the table in design D6: defined with its catalogue id,
  merged with the command or fact that carries it, or dropped with its
  reason and, for a conditional one, the condition under which it would
  return. Proof: 18 rows, one disposition each; `ledger-query` and
  `chain-reader` are the ids for H9 and H17; a case the table does not
  settle went to the planner.
- [x] 5.2 Add each defined helper to F's Commands in its alphabetical
  place: Kind `helper`; Status `draft`; a Definition that opens with the
  not-built paragraph, then a first paragraph that follows D5, then what
  it reads and returns, including each query a reading step needs (design
  D6 lists `ledger-query`'s); Effects; and a Kit source naming the H id,
  J32 and the `homes.md` rows. Take the wording from RM's table, INV
  `helpers.md` and the adopted sentences that describe the reading by
  hand. Proof: every helper the map defines is in F with the five fields;
  the checker is clean.
- [x] 5.3 For each merged candidate, make sure the receiving command's or
  fact's text covers what the candidate did; add the missing sentence to
  its Definition, with the H id in its Kit source. Proof: each merge row
  of the map cites the sentence that carries it.
- [x] 5.4 Apply D5's rule to the other commands a step cites: for each
  whose first paragraph is over 600 bytes, split it at an existing
  sentence boundary where the first part says what the command is for,
  when a step calls it and the call form, without changing a word. Give
  each paragraph the split makes a bold lead of two to five words, as S §8
  asks. List in `evidence.md` each command split, with its leads, and each
  one left, with its size. Proof: `git diff` of those Definitions shows
  paragraph breaks and leads only; the checker is clean.
- [x] 5.5 Give every entry of F's Commands the not-built paragraph of
  design D6 as the first paragraph of its Definition, with the sentence
  D6 gives for its case, and replace any ad hoc note of the same kind
  (such as "To build:" in `git-changes`). Proof: every command entry opens
  with the paragraph; no ad hoc build note remains; the checker is clean.

## 6. The facts FN10 to FN48 (design D6)

- [x] 6.1 Add to `catalogue-map.md` the 39 rows FN10 to FN48 of INV
  `facts-needed.md`, each with its decided home and decision from INV
  `homes.md`, its disposition (an entry with its id, merged into a named
  entry, or not a fact with the reason and where the value is read), its
  observer and its Use. Proof: 39 rows, one disposition each; FN13, FN24
  and FN32 are not facts; every observer is a catalogued command or a
  `record › entry.property`; a fact with no observer went to the planner.
- [x] 6.2 Add the entries to F's Facts after the existing nine, grouped
  by source in D6's order, with the fields of S §8 and a Kit source naming
  the FN rows and the decision. Where an observer is a helper task 5.2
  defined, nothing more is needed; where it is an existing command whose
  Definition does not yet state the reading, add the sentence to that
  Definition. Proof: every entry the map names is in F; the checker is
  clean, including the check that a named property is declared on its
  entry.

## 7. Step references and the helper list (design D6)

- [x] 7.1 For each fact and helper with an entry, add the `Ref` to every
  reading step: the step units in `facts-needed.md`'s "Read by" column and
  the steps RM's last paragraphs name. Record in `catalogue-map.md`, for
  each reading step, that it gained the `Ref` or why it did not (for
  example, the reader is a rule or a command, not a step). Add nothing
  else to a step. Proof: Automated Evidence 4's expected result; the
  checker is clean, including invariant 10 for each `always` fact.
- [x] 7.2 Rewrite RM's "Future helper candidates" section as the list
  after W1 (each id, its disposition and its catalogue id), and replace
  the sentence "No step's `Ref:` names a helper of this list until it is
  built" and the paragraph that follows it with D6's rule and a pointer to
  the entries. Keep the paragraph on the write side of command
  `follow-up`, updated only where it names a helper by its H id. State
  the not-built rule in S §8. Proof: RM lists no helper the map does not,
  and the map none RM does not; no sentence of K says a `Ref` waits for
  the build.
- [x] 7.3 Search K, outside `bin/` and dated history, for `Rules in full`,
  `in full`, `linked`, `pasted` and `until it is built`. Correct each
  sentence that contradicts design D2 to D6, and list every hit in
  `evidence.md` with its disposition. Proof: the list is complete against
  the `grep` output; the checker is clean.

## 8. The projection, the budget and the card-weight document (design D7)

- [x] 8.1 Run `evidence/project-cards.mjs` on K as it now stands and
  record its full output in `evidence.md`, beside today's render of each
  card and the figures of task 1.3. Proof: the designed total is at least
  a quarter below 1,247,017 bytes; if not, stop and return to the planner.
- [x] 8.2 Compute the budget by D7's rule (each projected figure plus 10%,
  rounded up to the next whole kilobyte) for the 13 cards, the static rule
  text and the two totals. Proof: the arithmetic is shown in
  `evidence.md`.
- [x] 8.3 Write CW with the sections design D7 lists: the measure; the v1
  baseline in summary, from task 2.3; where each rule is delivered, in
  brief, pointing to S §8b and to where F states each `linked` rule's
  command, with no list of the pairs; the reference small change and its
  session table; the projection, with each card's interim size while
  commands are unbuilt; the budget table (card, size today, projected
  full size, limit; then the static text and the two totals); how the budget
  changes; and where the figures come from. Name the document in
  `K/README.md`'s `docs/` row. Proof: Automated Evidence 7's expected
  result; every number in CW is in `evidence.md`; the checker is clean.

## 9. The input for W2 and the cutover recommendation (design D8, D9)

- [x] 9.1 Write `w2-input.md`: the two Context lines of design D8, checked
  against the `coverage` property that both ledgers' review disposition
  entries declare and against S §6a, with the one behaviour that changes
  stated in a paragraph for the owner; the four lines of held item H-R9,
  word for word from the adopted-drafts mapping, with where each goes and
  the checker change of H-R13; and the list of what W2 and C3 must build
  or prove for this design, with anything the parser or checker refused
  during this work. Proof: Automated Evidence 8's expected result.
- [x] 9.2 Write `cutover-cost-recommendation.md` as design D9 lists it,
  from the baseline of task 2.3 and the projection of task 8.1. Proof:
  every number in it is in `evidence.md`; it states what the comparison
  leaves out, gives one recommendation with reasons, and changes no
  roadmap file.

## 10. Closing checks

- [x] 10.1 Run Automated Evidence 1 to 10 of the proposal in order and
  record each result under its full label in `evidence.md`, with the
  digest comparison of Automated Evidence 6 and the `git diff --stat` of
  Automated Evidence 9. Proof: each label has one result.
- [x] 10.2 Prepare the three Human Acceptance prompts in `evidence.md`,
  each under its full label: the budget table with the comparison; the
  two Context lines with the behaviour that changes; and the summary of
  the delivery design with the static text's size and its lighter
  alternative, the table of changed `Applies` values, the helpers
  defined, merged and dropped with each drop's reason, the not-built
  marking and the cutover recommendation. Do not ask the owner and do not
  record an answer. Proof: the three prompts are there, each readable
  without opening another file.
- [x] 10.3 State in `evidence.md` what each partial or negative result
  means for the confirmed outcome (`confirmed-meaning.md`): anything the
  baseline could not show, any candidate left `pasted`, any sentence kept
  in a rule, any first paragraph left long, and anything listed for the
  planner. Proof: each such result has one sentence, or the section says
  there is none.

## 11. Corrections from Change Review round 1 (`findings.md`, RF1 to RF6)

- [x] 11.1 RF1. Rewrite the not-built sentence of every command entry
  that says "Until it is built, do by hand what this Definition says", by
  design D6's three cases in their order. Check every other entry against
  case 1 as well. List each entry with its case and sentence in
  `evidence.md`. Proof: `grep` finds the old sentence nowhere in K; no
  entry's sentence tells the agent to do what its Definition or a rule
  reserves for the command; the checker is clean.
- [x] 11.2 RF2. In `sessions.launches`, "Record the approval once", say
  again that the agent passes the owner's words "as they were said". In
  `branch-cleanup` Effects, restore "a route that publishes nothing, as
  `change.complete`'s local-only route". Correct the clause of the
  `sessions.cleanup` Kit source that says the rule keeps the local-only
  route's rule. Update the two rows of `mechanics-mapping.md`. Read each
  "already there" row against its destination sentence and record in
  `evidence.md`, for each, that the destination says everything the base
  sentence said, or what was restored. State under Automated Evidence 5
  that the script proves presence and this reading proves equivalence.
  Proof: `grep "as they were said"` finds the rule; the sentence check
  lists nothing; the always-on digest is unchanged; the checker is clean.
- [x] 11.3 RF3. In RM and CW, replace each path into
  `openspec/changes/weight-design-catalogue/` by the change's name and
  the file ("change `weight-design-catalogue`, `catalogue-map.md`"), as
  K's Kit sources cite a change, and say once that an archived change is
  under `openspec/changes/archive/`. Replace "the map above" in RM by the
  same citation. Proof: `grep -rn "openspec/changes/weight-design-catalogue" openspec-kit2`
  finds nothing; the checker is clean.
- [x] 11.4 RF4. Apply design D5's rule to every command a card shows that
  task 5.4 did not cover: the observers of facts a step cites, and the
  routes' commands. Split where D5 allows, with leads. State in S §8 what
  D5 says of the not-built paragraph, and correct the cross-reference in
  S §8b from "Statement style" to the paragraph that holds the rule. List
  in `w2-input.md` every command a card shows whose first paragraph stays
  over 600 bytes. Proof: the list in `evidence.md` names every such
  command with its size and outcome; the checker is clean.
- [x] 11.5 RF5. In `evidence/session-weight.mjs`, count as Launch the
  whole packet of a launched session: the marker message and the message
  that follows it. Rerun both baseline runs. Carry every changed figure
  into `evidence.md`, CW's baseline summary and
  `cutover-cost-recommendation.md`, and reword the sentence that calls
  the reviewer session's load small. Proof: the reviewer session's Launch
  bytes are of the size its largest request implies; every baseline
  number in CW and the recommendation is in `evidence.md`.
- [x] 11.6 RF6. Correct: `evidence.md` 8.1 and its later repeat, where
  1,247,017 is called a v1 figure (it is v2's render at the base); the
  Human Acceptance 3 prompt, which gives the static text's parts without
  the 856 bytes of headings; CW's "W1 of the conversion roadmap" (the
  roadmap is `action-framework`). Add to the Human Acceptance 1 prompt
  the cards whose interim size is over their limit until their commands
  are built, with both figures. Proof: each corrected sentence is quoted
  in `evidence.md`.
- [x] 11.7 Rerun `evidence/project-cards.mjs` on K. If any figure
  changed, recompute the limits by D7's rule and update CW's tables and
  the Human Acceptance prompts. Rerun Automated Evidence 1 to 10 and
  record each result under its full label in a section "Round 2" of
  `evidence.md`. Proof: each label has one round 2 result; CW agrees with
  the projection.

## 12. The owner's amendment after delivery (design D11, D12)

- [x] 12.1 Rewrite S §8's paragraph "Intent" as design D11 defines the
  field: one or two sentences addressed to the agent, drawn only from
  the Statement, at most 350 bytes, on every rule; dated owner,
  2026-11-18, replacing the form of 2026-10-26. In S §8b add one
  sentence that every card citing a rule shows that rule's summary, and
  the condition of design D12 on once-per-session printing. Search K for
  "Encourage:" and for a description of Intent as written for the owner;
  correct a sentence that now contradicts D11, and list each hit with its
  disposition. Dated history is not rewritten. Edit no file under
  `openspec-kit2/bin/`: a comment there that describes the old form is
  listed for W2. Proof: the checker is clean; the hits are listed in
  `evidence.md`.
- [x] 12.2 In F, replace the text of each rule's `Intent` field by its
  draft in `rule-summaries.md`, as written, and add the field to
  `work.delegation` in the position S §8 gives it. Then read each draft
  against its rule's Statement. Do not reword a draft: list any that
  says something the Statement does not, or contradicts it, and return
  to the planner if there is one. Proof: a script finds each of the 58
  rules' `Intent` equal to its draft; no "Encourage:" remains in a
  rule's `Intent`; none is over 350 bytes; the always-on digest is
  unchanged; `evidence.md` records the reading, rule by rule, as "agrees"
  or the difference; the checker is clean.
- [x] 12.3 Add to `w2-input.md`: the rename of the field `Intent` to
  `Summary` in the parser, the renderer and the catalogue browser, with
  the checker requiring it on every rule; the live comparison of design
  D12, with its three options, what it measures and that the owner
  decides on the result; and the question of how the runtime detects
  that a session no longer holds a rule. Proof: each of the three is in
  the file under its own heading.
- [x] 12.4 Rerun `evidence/project-cards.mjs` on K and replace
  `evidence/projection-w1.txt`. Recompute the limits by D7's rule and
  update CW's tables. In CW, mark the "designed" limit for the reference
  small change provisional until W2's comparison, name the "in full"
  limit as the one that holds if the design reverts, and say in one
  paragraph that every card citing a rule shows its summary. Carry
  changed totals into `cutover-cost-recommendation.md`. Proof: every
  figure in CW's tables is in the rerun output or follows from it by
  D7's rule; no projected figure is over its limit.
- [x] 12.5 Update the Human Acceptance prompts in `evidence.md`. Prompt
  1: the recomputed table and the provisional mark. Prompt 3: the 58
  summaries, each with its rule's id, readable without opening another
  file; the condition; and the W2 comparison. Do not ask the owner and
  record no answer. Proof: the prompts are there under their full
  labels.
- [x] 12.6 Rerun Automated Evidence 1 to 10 and record each result under
  its full label in a section "Round 3" of `evidence.md`. For Automated
  Evidence 9, the planned files now include `rule-summaries.md`, which
  the planner added. Proof: each label has one round 3 result.

## 13. Five corrected summaries (`findings.md`, round 1 of the second count)

- [x] 13.1 In F, replace the `Intent` text of `routing.working-mode`,
  `sessions.owner-questions`, `sessions.orchestration`,
  `review.isolation` and `review.correction-routing` by its corrected
  draft in `rule-summaries.md`, as written. Read each of the five against
  its rule's whole Statement and record "agrees" or the difference in
  `evidence.md`; do not reword one, and return to the planner if one
  still differs. Proof: `evidence/check-summaries.mjs` reports 58 of 58
  equal and none over 350 bytes; the always-on digest is unchanged; the
  checker is clean.
- [x] 13.2 Rerun `evidence/project-cards.mjs`. If a figure changed,
  replace `evidence/projection-w1.txt`, recompute any limit by D7's rule,
  and carry the change into CW, `cutover-cost-recommendation.md` and the
  Human Acceptance 1 prompt. Replace the five summaries in the Human
  Acceptance 3 prompt. Rerun Automated Evidence 1, 6, 7, 9 and 10 and
  record them under their full labels in a section "Round 4" of
  `evidence.md`; the other labels' round 3 results stand, since nothing
  they cover changes. Proof: the five labels each have a round 4 result;
  CW agrees with the projection.

## 14. One corrected summary (`findings.md`, round 2 of the second count)

- [ ] 14.1 In F, replace the `Intent` text of `review.isolation` by its
  corrected draft in `rule-summaries.md`, as written. Read it against the
  rule's whole Statement and record "agrees" or the difference in
  `evidence.md`; do not reword it. Rerun `evidence/project-cards.mjs`; if
  a figure changed, replace `evidence/projection-w1.txt`, recompute any
  limit by D7's rule and carry the change into CW,
  `cutover-cost-recommendation.md` and the Human Acceptance 1 prompt.
  Replace the summary in the Human Acceptance 3 prompt. Rerun Automated
  Evidence 1, 6, 7, 9 and 10 and record them under their full labels in a
  section "Round 5" of `evidence.md`. Proof:
  `evidence/check-summaries.mjs` reports 58 of 58 equal and none over 350
  bytes; the always-on digest is unchanged; the checker is clean; CW
  agrees with the projection.
