<<<OSGK-REVIEW-RESULT
# Plan Review, Stage 1: weight-design-catalogue

**Target:** `openspec/changes/weight-design-catalogue/` at `change/weight-design-catalogue@1eb2a0242f7d0567c755feac763f319f888fe29b`, checked against the base text in this worktree (`openspec-kit2/framework.md` (F), `openspec-kit2/schema/action-schema.md` (S), `openspec-kit2/docs/rule-mechanics.md`, `openspec-kit2/bin/lib/render.mjs`, the mechanics inventory and roadmap item W1).
**Mode:** isolated, read-only and advisory. This stage assigns no dispositions, routes nothing, writes nothing and makes no checkpoint.
**Feedback Items:** none. No human input came with this review.

## What I checked and found sound

- **Counts.** F holds 13 actions, 8 topics, 58 rules (11 `always`, 28 `pasted`, 18 `linked`, 1 other), 9 facts and 28 commands.
- **The 16 cited `linked` rules.** Steps cite exactly 16 of the 18 `linked` rules. `sessions.from-a-follow-up` and `sessions.another-repository` are cited by no step and named by no template, so they are on no card today.
- **The six static topics.** They match the renderer's always-on set.
- **The `session` helper.** It is on three cards, as the design says.
- **Task count.** There are 34 tasks.
- **Inventory input.** The facts and helpers match the inventory (J27, J28, J32, AU21 to AU25, `homes.md`), including FN13, FN24 and FN32 as `not-a-fact`, and H18 not added.
- **Confirmed meaning.** The plan's overall shape (one change, design text only, growth budget, held words recorded for W2, a cutover recommendation) follows the confirmed meaning and the owner's two adjustments.

## Review Finding 1: The two rules kept `linked` fail the design's own three-part test, and one of them would never be delivered

- **Source:** Stage 1.
- **Target:** design D2 ("The new meaning of `linked`"; "Two rules meet the test at planning"), task 3.5, task 1.3, and confirmed meaning item 3.
- **Claim:** `sessions.from-a-follow-up` and `sessions.another-repository` "meet the test" and are delivered by command `session` at `start`.
- **Affected surface:** F rules at F:1821 and F:1983, the `session` Definition, S §8b and CW's list of `linked` rules.
- **Evidence:**
  - **Criteria 1 and 2 fail for `sessions.from-a-follow-up`.** Its "Before the call" paragraph runs `osgk follow-up point` before the call. Its "Fresh, or a branch" paragraph decides which command form to run (`start` or `branch`). Its "The owner's 'now' is the approval" paragraph covers what to state to the owner first under `always-ask`. All of this is needed before `session start` runs.
  - **The tests fail for `sessions.another-repository` too, and its delivery moment does not exist here.** It requires the owner's yes and removal of sensitive detail before anything leaves this project. It says to run *that repository's own* `osgk session start`, so this repository's `session` never runs. Its "No qualified checkout" case starts nothing, so no command delivers it. The `session` Definition says nothing about another repository.
  - **The design delivers both too late.** It puts them in `session`'s output "at `start`", after the decisions they govern.
  - **Task 3.5 skips the test.** It adopts both as `linked` without applying the test. Only the five candidates in task 4.6 are tested.
  - **The lever as planned saves nothing.** Both rules are on no card today. The five candidates are all cited by judge steps, so most will likely fail criterion 2.
  - **The plan departs from the confirmed wording without saying so.** The confirmed meaning says "delivered by that route's command when the route is taken". The design widens this to any catalogued command, here a helper.
- **Confidence:** high for the test failures and for `sessions.another-repository`'s missing delivery moment. Medium for the expected yield of the five candidates.
- **Suggested remedy:**
  - Apply the three-part test to these two rules in execution, as for the other candidates. Do not pre-decide them.
  - State in the design whether the route-command lever is expected to remove any bytes.
  - Record the widening from "route's command" to "command", or keep the meaning's wording.
- **Permission supplied or preserved:** none new. It preserves the confirmed boundary that no rule's judgment is weakened.

## Review Finding 2: Moved how-to text and the hidden rest of Definitions depend on command behaviour that no item is assigned to build

- **Source:** Stage 1.
- **Target:** design D4, D5 ("The command says it when it is used: in its usage text, with its output…"), D2 (a `linked` rule is "delivered by a command, in that command's output"), D8's list of what W2 and C3 must build, and the proposal's notes for the Roadmap Develop lane.
- **Claim:** text that leaves the card and the static file still reaches the agent at the moment of use.
- **Affected surface:**
  - The four rules of D4, whose text moves from the static file and pasted rules into command Definitions.
  - Every command whose Definition beyond the first paragraph is cut from the card.
  - The roadmap items C2, C3 and S, which build those commands.
- **Evidence:**
  - **F only requires fix text.** F's opening requires refusal codes and fix text. It does not require usage text or output that restates a command's contract.
  - **No list carries the obligation.** D8's list covers only the parser reading `linked` commands, first-paragraph rendering, the session record, `rule`, the budget check and the live proof. The Roadmap Develop notes name only D3's two builds. Neither asks the items that build `follow-up`, `session`, `branch-cleanup` or `integrate` to print moved how-to text or to deliver `linked` rule text.
  - **The roadmap text does not carry it either.** C2's outcome does not mention this behaviour.
  - **The gap shows up early.** Until those commands are built, the moved text sits only where no agent sees it. That covers W2's planned live runs and C3's first runs.
- **Confidence:** medium-high.
- **Suggested remedy:**
  - Add the obligation to D8 and `w2-input.md`: each command built after W1 delivers its moved how-to text, its contract and its `Delivers` rules at use.
  - Add it to the Roadmap Develop notes for C2, C3 and S.
  - Alternatively, state in S §8b what an agent reads until a command is built.
- **Permission supplied or preserved:** none new. No roadmap write is implied; the notes lane stays the route.

## Review Finding 3: Task 5.4's paragraph splits would break S §8's Statement style

- **Source:** Stage 1.
- **Target:** design D5 ("splits the paragraph at an existing sentence boundary … without changing a word") and task 5.4.
- **Affected surface:** single-paragraph Definitions over 800 bytes that steps cite, such as `admission`, `branch-cleanup` and `integrate` (F:3657 to F:3797).
- **Evidence:**
  - **S §8 requires leads on split Definitions.** It applies Statement style "to the Definition of a command or profile when it exceeds one paragraph": every paragraph opens with a bold lead phrase.
  - **The split forbids adding them.** Splitting "without changing a word" creates two-paragraph Definitions with no leads. The checker does not catch this.
  - **The size thresholds disagree.** D5 caps the first paragraph at "about 80 words" (roughly 500 bytes) but triggers the split only above 800 bytes.
- **Confidence:** high.
- **Suggested remedy:**
  - Allow bold leads to be added at a split, and record each as a form edit in `evidence.md`.
  - Or list these commands for a later restyle instead of splitting them.
  - Align the 80-word cap and the 800-byte trigger.
- **Permission supplied or preserved:** none new. The owner's Statement-style rule stays in force.

## Review Finding 4: The destination planned for `open-items` contradicts D4's move rule, Automated Evidence 5 and D10

- **Source:** Stage 1.
- **Target:** design D4 ("for `open-items` the action command as S §6b describes it"), task 4.3, proposal Automated Evidence 5 and design D10.
- **Affected surface:** the `open-items` topic (F:141), S §6b and `mechanics-mapping.md`.
- **Evidence:**
  - **D4's move rule** sends a how-to sentence to "the Definition of the catalogued command". F catalogues only one action-kind command (`change.write`, F:3691). No generic action command exists.
  - **S §6b is not in F.** Automated Evidence 5 expects every moved sentence to have "destination text … in F".
  - **D10's S row lists no §6b edit.** So a sentence moved to S §6b either fails Automated Evidence 5 or forces an unplanned file edit.
- **Confidence:** high.
- **Suggested remedy:**
  - Either name S §6b as an allowed destination, and update D4, D10 and Automated Evidence 5 to accept it.
  - Or keep `open-items` how-to sentences in the topic unless a catalogued command carries them.
- **Permission supplied or preserved:** none new.

## Review Finding 5: The v1 baseline and the v2 projection are not measured on comparable terms, and D9 rests on that comparison

- **Source:** Stage 1.
- **Target:** design D1 (run selection, the Static class), D7 (the reference small change) and D9.
- **Claim:** the comparison supports a recommendation on the cutover cost rule.
- **Affected surface:** `evidence.md`, the baseline summary in CW, and `cutover-cost-recommendation.md`.
- **Evidence:**
  - **The two sides cover different work.** The v1 run counts only sessions whose working directory is the change's worktree, so it excludes the pre-worktree Change Initiate session. The v2 reference includes `idea.intent` and `change.propose` in the planner session, which corresponds to that excluded work.
  - **The excluded session is within reach.** The effect envelope already allows sessions whose working directory is this repository.
  - **v1's Static class has no defined source.** D1 counts it "each time it entered", but task 2.3 expects the system prompt may not appear in the records. No fallback is defined, such as `AGENTS.md` size at the session's commit.
  - **The gap falls where v2 differs most.** v2's main structural change moves 47 KB into the static class. Leaving that class unknown or estimated differently skews D9's class-by-class comparison.
- **Confidence:** medium.
- **Suggested remedy:**
  - Define a matching span: either include the source session or exclude the equivalent v2 cards from the comparable total.
  - Define how the Static class is counted when records lack it.
  - Have D9 state any remaining asymmetry.
- **Permission supplied or preserved:** none new. The envelope already covers sessions in this repository.

## Review Finding 6: The notes for the Roadmap Develop lane omit where W1's result departs from the roadmap text

- **Source:** Stage 1.
- **Target:** the proposal's "Notes for the Roadmap Develop lane", checked against roadmap W1 (`roadmaps/action-framework/roadmap.md` around lines 435 to 495).
- **Evidence:**
  - **Budget basis.** Roadmap W1 says the budget is "set from the baseline". The owner's adjustment 1 makes it a growth limit set from the projection.
  - **The idea run.** The roadmap asks for "one real idea" run under v1. The plan measures an improvement capture.
  - **Neither appears in the notes.** So the lane that reconciles W1's status may read the outcome as unmet, or the roadmap and cutover line may stay inconsistent with what was delivered.
- **Confidence:** medium.
- **Suggested remedy:** add both departures, with the owner's authority for each, to the notes. No roadmap write.
- **Permission supplied or preserved:** it preserves "no roadmap writes".

## Review Finding 7: The "Not built yet" marker depends on who defined a helper, not on whether it is built

- **Source:** Stage 1.
- **Target:** design D6 ("An entry that is not built yet"; "The commands adopted before W1 carry no such paragraph").
- **Affected surface:** cards that cite unbuilt helpers from before W1, such as `follow-up`, `session`, `sequence-status` and `active-changes`.
- **Evidence:**
  - **The roadmap's rule is about build state.** It says "the card marks one that is not yet built".
  - **Many unbuilt v2 commands go unmarked.** Steps already cite them. `git-changes` already carries an ad hoc "To build:" note.
  - **The stated reason applies to W1's helpers too.** "The runtime items build them before the first live run" is equally true of C2's `ledger-query`.
  - **Live runs will see it.** W2's live runs will show inconsistent marking.
- **Confidence:** medium.
- **Suggested remedy:** state one rule based on build state. Either mark every unbuilt helper a card shows, or record why marking only W1's helpers is enough for W2's live proof.
- **Permission supplied or preserved:** none new.

## Review Finding 8: CW's list of `linked` rules is a third, unchecked copy of what F holds

- **Source:** Stage 1, applying the Documentation requirements to a planning target.
- **Target:** design D2 ("CW lists every `linked` rule with its command and moment"), D7's CW sections, and the Documentation Plan ("F's entries keep their own definitions").
- **Evidence:**
  - **Two copies already exist in F.** Each rule's "What carries it" paragraph and each command's "Delivers." sentence already state the pairing. CW would be a third copy.
  - **Nothing keeps them in step.** No check synchronises the copies, which conflicts with `docs.one-owner`.
- **Confidence:** medium.
- **Suggested remedy:** have CW point to F, or a derived view, instead of restating the pairs. Otherwise mark it as an intentional synchronised copy and say what keeps it in step.
- **Permission supplied or preserved:** none new.

## Limitations

- **No commands run.** I had no shell. I did not run `check-framework.mjs`, `check-server.mjs`, `planning-card-sizes.mjs`, `openspec validate`, the practice archive, or any `git` command. The byte figures, the 41 `ok` lines and "valid" are taken from the plan's own records, not reproduced.
- **Other branch unseen.** I could not see the `build-ledger-layer` branch, so its task 9.1 dependency and its gaps G2 and G9 are unchecked.
- **Session records not opened.** I opened no Pi session records, which are out of scope for this review. Whether the v1 runs D1 needs exist, and whether the records hold the system prompt or `AGENTS.md` bytes, is unverified.
- **Inventory read in part.** I read only part of it: the `decisions.md` J26 to J28, J32, J33 and AU21 to AU25 sections, part of `homes.md` and `candidates.md`, and the headers of `helpers.md`. I did not check every FN row's reading steps against F's step labels.
- **Schema and roadmap read in part.** I did not read S §6a, the full S §6b, `weight-assessment.md` in full, the archived adopt changes, or the conversion `adopted-drafts/routing.mapping.md` (H-R9 and H-R13 wording).
- **Owner wording unverified.** I did not verify the owner quotes in `confirmed-meaning.md` against the source session.
- **Not judged:** the documentation standard text in `.openspec-kit/standards/documentation.md` and the planning owner-readable contract were not opened. Readability of the planning artifacts was judged directly.
<<<OSGK-REVIEW-RESULT>>>