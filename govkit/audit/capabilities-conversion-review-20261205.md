# Review: the constitution converted into capabilities and requirements

Reviewer: a fresh context, read-only. Nothing in the repository was changed.
State reviewed: `main` at `d1155b830`, `records` at `11e8231fa`.

## The short answer

- **Nothing important was lost.** All 25 clauses can be found again. Four small parts were dropped or thinned (findings 9 to 12).
- **One scenario was invented** (finding 13). Many others go beyond the clauses but come from the kit's rules or from earlier commits that quote the owner (finding 14).
- **Eight requirements say things the kit does not do today** (findings 1 to 8). Most were written from the owner's new words and the kit was not brought in line in the same commits. This is the main problem, because a requirement is meant to say what is true now.
- **The owner's eight statements are all acted on.** Two are only half carried out: the questions asked together, and research in proportion. Both are written as requirements, but the kit's rule and template still say the old thing.
- **The breakdown is mostly right.** Three things are wrong with it: the branch requirement sits in a capability about something else, the same situation is stated in more than one capability in nine places, and three purposes no longer match their files.
- **`govkit/design.md` says "It binds nothing", but parts of it bind**, and three of its statements about how the kit is built are not true.

Counts at HEAD: 7 capabilities, 43 live requirements, 135 scenarios, 5 "(removed)" stubs. All seven files parse with the kit's own parser.

---

## Findings

Each finding has a mark: **lost**, **invented**, **untrue**, **misplaced**, **not a requirement**, **unclear**, **intent not met**.

### A. Requirements that are not true of the kit today

#### 1. Questions asked together: the requirement says one thing, the always-on rule says the opposite — untrue, intent not met
- **Where:** `capabilities/owner-approvals.md`, "The owner is stopped three times, and otherwise only when needed" (R9), scenario "Several things to ask in one action". Against `govkit/rules/always.md` section 5 (also printed in `AGENTS.md`).
- **Evidence:** The requirement: "WHEN an action needs more than one answer from the owner THEN the agent works out all of them first and asks them in one stop, each with its own recommendation". The rule every session loads: "One decision per yes. One stop holds one ask." No card tells the agent to gather its questions first.
- **The owner said:** "if there's several stops that it should do to complete a card. It should identify all of those questions, stop, and get all of the feedback it needs at once."
- **Do:** Keep the requirement; it matches the owner. Change the rule's sentence to "One stop holds every ask the action needs, each with its own recommendation and its own yes." Then drop the scenario "Two decisions at once" from R7 or this one from R9: they say the same thing twice.

#### 2. Research in proportion: the kit still uses the old test for looking outside — untrue, intent not met
- **Where:** `capabilities/research.md`, "Research is in proportion to the task" (R3), scenario "A task with real choices". Against `govkit/records/research.md` ("Where to look") and `govkit/rules/research.md`.
- **Evidence:** The requirement: "WHEN a task is new to the project, or has several workable approaches, or will be reviewed at the level challenge THEN research goes to outside sources for established practice and the alternatives". The record instruction: "External sources only when one of these can change the decision, and name which: current tools, interfaces or standards the work depends on; security; a domain the repository gives no footing in; practice that is disputed or that the owner asked to compare." Nothing links research to the review level. The rule's summary still says it "looks outside only when called for".
- **The owner said:** "just like how ... adversarial review has to delve into alternate options, ... research for such a task would need to delve into a lot of external sources to understand best practices and different options."
- **Do:** Keep the requirement. Bring the "Where to look" instruction and the rule in line with it. This is a small text edit.

#### 3. Where a task is done: the requirement has a new test, the kit asks the old one, and the default is gone — untrue, intent not met (in part)
- **Where:** `capabilities/work-contexts.md`, "Tasks are carried out where it costs least" (R1).
- **Evidence:**
  - The scenario says the Where line "says why that is cheaper". The plan template asks: "Where: a worker, or here: why it is a small, bounded, low-risk edit." The rule `independent-review` says: "Each task is done by a fresh worker unless it is such an edit".
  - The owner said: "Tasks go to a fresh worker unless it's like a small task". That is a default. The requirement now has two conditions and no default: a worker "WHEN a change has tasks whose reading and output would fill the planning session's context", the session when the task is small. A middle-sized task falls between them. The earlier requirement was named "Fresh workers by default".
  - "on the cheapest model capable of them" and "a different one needs a reason": the kit has no way to choose a model at a hand-over. It always uses the role's model. The rule says: "How stakes and difficulty should change the model is an open research question."
- **Do:** Put the default back in the statement: "A task goes to a fresh worker, unless it is a small, bounded, low-risk edit that is cheaper to do in place." Keep the owner's reason (context and cost) as the why. Cut "cheapest model capable" and "a different one needs a reason" until the kit can do them, or record them as a wanted item.

#### 4. Follow-ups marked as taken: this happens when the item is approved, not when the change is accepted — untrue, misplaced
- **Where:** `capabilities/completion.md`, "Acceptance changes the requirements exactly as the items say" (R3), scenario "Follow-ups the change answered".
- **Evidence:** "WHEN an accepted change's items took up follow-ups THEN those follow-ups are recorded as taken". In the code the route that approves the intent does it (`govkit/bin/lib/action.mjs:805`: "The follow-ups each approved item lists under 'Follow-ups taken up' are set taken"). `complete.mjs` never sets it. The rule agrees with the code: "One that is taken up becomes part of a wanted item, which the owner approves in the usual way, and its status becomes `taken`".
- **The owner said:** "there's stuff in the completion capability that doesn't belong there. That's more about planning". This scenario is the last such piece.
- **Do:** Move it to `planning`, "Every opportunity to improve is offered as a follow-up", and write it as it is: when the owner approves an item that takes up a follow-up, the follow-up is marked taken and names the item.

#### 5. "and nowhere else" is not so — untrue
- **Where:** `capabilities/work-contexts.md`, "A change's work is kept on its own branch" (R5).
- **Evidence:** "its work and records are committed there and nowhere else". The planning card: "The purposes, the items, their approval and the research are committed on the records branch; the plan and its ledger on the change's branch." Follow-ups raised during a change also go to the records branch at once.
- **Do:** Say "its work, its plan and the plan's ledger are committed there", and drop "all" and "nowhere else".

#### 6. A waiver and "accepted without looking" are two names for one situation — untrue, unclear
- **Where:** `capabilities/owner-approvals.md`, "A waiver is recorded as a waiver" (R11); `capabilities/completion.md`, "The owner accepts what they can observe" (R2), scenario "A scenario the owner checks".
- **Evidence:** R11: "WHEN the owner accepts a change without one of its scenarios being shown THEN the record says "waived"". Completion R2: the line records "their words accepting it without looking". The record template writes that case as "`not observed: <the owner's words accepting>`", not "waived". No command looks at the word "waived" at all.
- **Do:** Decide which it is. I would keep "waived" for a requirement the owner sets aside for this change (the clause's meaning) and keep "not observed" for a scenario the owner chose not to look at. Rewrite R11's scenario to the first case. The clause said "a requirement"; "or a scenario" was added and causes the clash.

#### 7. "Every recommendation rests on research" has an allowed exception that the requirement does not state — untrue (small)
- **Where:** `capabilities/research.md`, R1.
- **Evidence:** The plan template allows "'none needed', with the reason". The rule: "'no research needed' is a valid result when the records already settle it".
- **Do:** Add a scenario: when the records already settle the question, the recommendation says so with the reason.

#### 8. "Records are safe to keep": nothing in the kit makes it true — untrue (known)
- **Where:** `capabilities/records.md`, R5.
- **Evidence:** The only text is one line in `govkit/records/README.md`, which no card or rule gives to an agent. `govkit/trace.md` says: "nothing yet (owner: no check for now)".
- **Do:** The owner already accepted this. Put the one line into `rules/always.md` section 2 so that an agent at least reads it, or mark the requirement as wanted, not delivered.

### B. Lost or weakened

#### 9. The intent as a conversation — lost
- **Where:** Clause 5. Now `owner-approvals` R9 and R4.
- **Evidence:** The clause: "The one exception is the intent, which is worked out with the owner in conversation and approved once at its end." No requirement says this. R4 reads the other way: "Planning stops for the owner only to settle something unclear or to approve". The planning card still says "Talk it through until the owner agrees". Only the definition of Intent in `design.md` keeps the idea.
- **Do:** Add a scenario to R9: while what is wanted is being worked out, the agent may talk it through with the owner; it is approved once, at the end.

#### 10. "The least by default" beyond review — lost
- **Where:** Clause 13, second half.
- **Evidence:** "Beyond review, the default stays: the minimum evidence each record requires, research in the repository only, and for each role a default model set once for the project. Each step beyond the default needs a reason." The model part survives in `work-contexts` R1. The research part was replaced on the owner's words. "The minimum evidence each record requires" and "each step beyond the default needs a reason" are nowhere.
- **Do:** Ask the owner whether the general rule is still wanted. If yes, one requirement in `records`: a record asks for the least evidence that shows the thing, and more needs a reason.

#### 11. The factors for choosing the review level — weakened (moved to guidance without saying so)
- **Where:** Clause 13 listed eight factors. `capabilities/review.md`, "Review is in proportion" (R3) says only "weighs what the change risks against what a harder review would cost and add".
- **Evidence:** The eight factors now live only in `govkit/rules/independent-review.md`. By `design.md` that is right ("Advice on how to make a judgment is guidance"). But the owner approved that list as part of a clause, and it can now change without the owner.
- **Do:** Accept it, and say so to the owner once. Or name the factors in one scenario of R3.

#### 12. Smaller thinning — weakened
- **A task's trace to its scenario.** Clause 16: "Each delivered task traces through its record to the meaning it realizes and the scenario it serves." Now `planning` R11: "names the requirement it realizes". The kit's template also stops at the requirement. The first conversion had a requirement for this in `records` ("Each delivered task traces to what it serves"); the re-sort removed it. One of its scenarios went to `planning` R11; the other is covered by `completion` R2. True of the kit, but weaker than the clause.
- **"No more than needed" for a purpose and a meaning.** Clause 7 covered "a purpose, a wanted item, a meaning and a task list". Items and tasks are covered. For a meaning it is only shown ("The minimum is shown before the approval"). For a purpose it is gone.
- **The objective each clause served.** Each clause carried "(outcome)", "(cost)" or "(owner's time)". No requirement does. `AGENTS.md` says every requirement serves one, but nothing shows which.
- **The earlier requirement "Fresh workers by default"**, scenario "A first review": a fresh worker made every first review. Now the level decides, and a check is made by the planner. This follows the reworded clauses 10 to 13 (commit `2b789f5ad`, owner: "Yes."). It is a change of meaning, made on purpose.
- **Do:** Tell the owner about these four in one list. None needs action unless the owner wants it back.

### C. Invented, or beyond the clauses

#### 13. "The owner's own text" has no source — invented
- **Where:** `capabilities/owner-approvals.md`, "A change to what the owner approved needs the owner's approval" (R10), scenario "The owner's own text".
- **Evidence:** "WHEN the agent edits a text the owner approved THEN it changes only the wording the owner's words cover". It is not in the constitution, the earlier requirements, the owner's words, or any rule, card or template. It first appears in commit `d5ddc50cf`.
- **Do:** Remove it, or ask the owner. R8 already says "an approval covers what it names and nothing more".

#### 14. Requirements taken from the kit, not from a clause — not invented, but the owner has not read them as requirements
- **Where and source (each checked in the git log or the kit):**
  - `planning`, "Nothing exists before the owner's yes": commit `8b493c251` (owner: "Would a better pattern be that intent and/or plan is written in scratch and only scaffolded in the worktree after approval?", "Yes").
  - `planning`, "A plan says what else was considered and what it assumes": commit `77b06b34c` (owner: "Yes").
  - `records`, "A complete record is what lets an action go on" (scenarios 1 to 3), "A command checks a record's form", "The command writes what it already knows": commits `04922241a` and `984b0a409`, and the owner's standing preference that validation is structural only.
  - `owner-approvals`, "The kit governs changes to what the project must do", scenarios on direct work: `rules/always.md` section 4.
  - `review`: the note, the owner overriding who reviews, the reviewer committing nothing: the rules `findings`, `independent-review` and `always` 6.
- **Do:** Nothing to remove. Show the owner this list once, since these are now protected meaning.

#### 15. The purposes say "Approved by the owner" on a general go-ahead — could not verify
- **Where:** `records` branch, `capabilities/*/purpose.md`, all seven.
- **Evidence:** Each says "Approved by the owner." The recorded authority is "I'd actually prefer for you to just directly convert it; Yes, you all your other recommendations." Those words do not name the purposes. `owner-approvals` R8: "an approval covers what it names and nothing more".
- **Do:** Have the owner read the seven purposes (five short bullets each) and say yes. They need editing anyway (finding 17).

### D. The breakdown: misplaced and stated twice

#### 16. The branch requirement is in a capability about something else — misplaced
- **Where:** `capabilities/work-contexts.md`, "A change's work is kept on its own branch" (R5).
- **Evidence:** The capability's purpose: "Where the work of a change is done: in the planning session's own context, or by a fresh worker." A git branch is not a context in that sense. Clause 17 was one clause: "Work happens on its own branch. A change is integrated into the default branch only after the owner accepts it." It is now in three places: `planning` "Nothing exists before the owner's yes", `work-contexts` R5, `completion` "A change reaches the default branch only when the owner accepts it". A change to when the branch is made would edit three capabilities.
- **Do:** See the recommended breakdown. Widen this capability to "how the tasks are carried out: by whom, where, and on what branch" and name it for that (`execution`, or the owner's word "implementation"). Then R5 fits, and every stage of a change has a home.

#### 17. Three purposes no longer match their files — misplaced
- **Where:** `records` branch.
- **Evidence:**
  - `completion`, Scope: "Where a change's work is kept until it is accepted ..." That requirement moved to `work-contexts`.
  - `work-contexts`, Scope: "... and how far back a correction goes". That requirement moved to `review`. The branch is not mentioned.
  - `owner-approvals`, What it is: "What needs the owner's decision, how the kit asks the owner to decide, and what it records". Three jobs in one sentence (see finding 24).
- **Do:** Rewrite the purposes in the same change that settles the breakdown. A move is not finished until both purposes are right.

#### 18. The same situation is stated in more than one capability — misplaced (overlap)
| Situation | Stated in |
|---|---|
| More than half of the approved meaning is replaced | `review` R1 "A correction that makes the work substantially new" (reviewed as new); `work-contexts` R1 "A correction that replaces most of the meaning" (planning starts again) |
| What the owner is shown when asked to approve a meaning | `owner-approvals` R1 "A meaning to approve"; `review` R2 "The level is put to the owner"; `planning` R12 "The owner sees them" |
| What the owner is shown when asked to approve an intent | `owner-approvals` R1 "An intent to approve"; `planning` R3 "The recommendation"; `planning` R7 (the ask says how the item adds) |
| A requirement goes to one capability | `planning` R4; `planning` R7; `records` R6 "A new rule for the project"; `owner-approvals` R4 "Capabilities proposed" |
| A worker returns and commits nothing | `work-contexts` R1 "What a worker returns"; `review` R5 "The reviewer returns" |
| A finding that changes the approved meaning | `owner-approvals` R10; `review` R7, two scenarios |
| Who writes what on a finding's line | `review` R6 "A finding is raised"; `review` R7 "A finding is written" |
| One small item approved with its plan | `owner-approvals` R1, R4 and R9 |
| Two decisions in one stop | `owner-approvals` R7 "Two decisions at once"; R9 "Several things to ask in one action" |

- **Evidence that this already bites:** `owner-approvals` R1 lists what a meaning's ask holds: "the plan's summary bullets, what changes where and how it will be reviewed". `planning` R12 adds the alternatives and the risks. The command does show them (`govkit/bin/lib/plan.mjs:692`). So R1's list is already out of date.
- **Do:** State each once. My rule (principle 3 below): file it under the thing the THEN line is about. What the owner is shown is about the ask, so it lives in `owner-approvals` R1, with the full list. `planning` R12 keeps what the plan must say and drops "The owner sees them". `review` R2 drops "The level is put to the owner". The "more than half" case becomes one scenario with both results, in `review`.

#### 19. "What governs is written once" is not about records — misplaced
- **Where:** `capabilities/records.md`, R6.
- **Evidence:** The capability's purpose: "What the kit writes down as a change goes through its actions". R6's first scenario is where a requirement lives (that is `planning` R4). Its second, "A document that repeats the code ... is not written", is about a plan's Documentation section. `design.md` also says documentation quality is "not requirements".
- **Do:** Fold scenario 1 into `planning` "A requirement lives in one capability". Move scenario 2 to `planning` as a short requirement on the plan's documents, or leave it to the documentation standard and tell the owner clause 20's second half is now a standard.

#### 20. One requirement doing four jobs — misplaced
- **Where:** `capabilities/work-contexts.md`, "Tasks are carried out where it costs least" (R1).
- **Evidence:** Its five scenarios cover where a task runs, what a worker returns, which model runs, and when planning starts again. Only the first two fit the name.
- **Do:** Keep scenarios 1 and 2 under this name. Make "A worker returns its result and commits nothing" its own short requirement (it then also covers reviewers). Move the "more than half" case to `review` (finding 18).

#### 21. A review's behaviour stated in `planning` — misplaced (small)
- **Where:** `capabilities/planning.md`, "Each task says what it serves and how it will be shown" (R11), scenario "A heavy proof".
- **Evidence:** "THEN the plan's review raises it as a finding". The THEN is about the review.
- **Do:** Write it about the task: "a task's proof is one named test or one short check". The review finds what breaks a requirement anyway.

#### 22. The stubs and the numbers — unclear (small)
- **The five "(removed)" stubs follow the kit's own rule** (`govkit/records/capability.md`: "A removed requirement keeps its heading"). Keep them. Four of the five were moved, not removed. Start their line with "Moved to" so a reader can tell.
- **`capabilities/records.md` reused two numbers.** Between the two commits of today, "Records are safe to keep" went from R6 to R5 and "What governs is written once" from R7 to R6. The rule: "A requirement's number never changes and is never reused." Harmless here (they lived six minutes), but it is the rule.
- **Moved requirements lost their plan mark.** `planning` R7, R9 and R10 now say "(plan `direct-20261205`)". They came from the plans `owner-facing-approvals` and `observed-proofs-and-cheap-corrections`. `review` R7, moved the same way, kept its mark. No plan named `direct-20261205` exists in `plans/`.
- **Do:** Keep the original mark when a requirement moves unchanged.

### E. The design document, AGENTS.md and the trace

#### 23. `design.md` says it binds nothing, but parts of it bind — unclear, not coherent
- **Where:** `govkit/design.md`, opening and "Definitions", "How guidance is delivered".
- **Evidence:** "It binds nothing." Two lines later: "The definitions fix the meaning of words the requirements use, so only the owner changes them." Two definitions carry rules of their own: "Small, bounded, low-risk edit: ... Such work may be done in the planner's own context" and "Protected meaning: ... From then on only the owner changes it." "How guidance is delivered" is written as rules: "A rule exists only in two cases".
- **Do:** Say what is so: "The definitions bind. The rest explains." Check that each rule inside a definition is also a requirement (both are: `work-contexts` R1 and `owner-approvals` R10), then cut the rule sentence from the definition so it only defines.

#### 24. Two documents say where text goes, and they disagree — not coherent
- **Where:** `govkit/design.md`, "How guidance is delivered"; `govkit/docs/placement.md`.
- **Evidence:** design: "Advice on how to make a judgment is guidance: it goes in the instruction of the record section where the judgment is written". placement, on a template: "Does not hold: how to judge; policy". The templates today do hold how to judge (commit `04922241a`: "criteria moved from rules, standards and cards into section instructions"). `placement.md` also has no row for "is this a guarantee, a setting or guidance?", which is the first question.
- **Do:** Make `placement.md` the one place that says where text goes. Put the three-way test (guarantee, setting, guidance) at the top of its table. Correct its template row. Let `design.md` keep two lines and point to it.

#### 25. Three statements in `design.md` about how the kit is built are not true — untrue
- **"The actions" table lists six actions, starting with Intent, and "A seventh card, the worker".** There are five action cards and the worker (`govkit/cards/`). Intent is the first part of the planning card. `AGENTS.md` says "the five actions". The table was copied from the constitution unchanged. Its Plan review row also still lacks the capabilities' requirements, which the owner added today.
- **"Only a route commits".** New in `design.md`. `govkit follow-up`, `govkit item drop` and `govkit level` each commit on their own (`follow-up.mjs:99`, `items.mjs:182`, `level.mjs:46`).
- **"What the kit does not guarantee: ... The mechanics of sessions, branches and cleanup."** Three requirements now guarantee branch and cleanup behaviour: `planning` "Nothing exists before the owner's yes", `work-contexts` R5, `completion` "A change is withdrawn".
- **Do:** Correct the table to five actions and the worker. Say "a route commits the records and the work of an action". Narrow the fourth bullet to what is really left to the commands (worktrees, sessions, cleanup of drafts).

#### 26. The trace is incomplete and partly out of date — untrue
- **Where:** `govkit/trace.md`; `AGENTS.md`, "What is where".
- **Evidence:** Six live requirements have no row: `owner-approvals` "Planning stops only where a decision is needed"; `planning` "A stale item is shown as stale", "A new capability needs a reason", "The meaning is measured by what the owner will observe", "Tasks are written from the code they change"; `review` "A correction goes only as far back as it must". Rows name things that do not exist: the steps `meaning-sound`, `research-sufficient`, `research-covers`, and "Meaning sound" in the plan ledger. `AGENTS.md` still says `trace.md` shows "which clause each part serves".
- **Do:** Add the six rows, correct the step names, change "clause" to "requirement".

#### 27. The capability table in `design.md` is a third copy — not coherent (small)
- **Where:** `govkit/design.md`, "Capabilities".
- **Evidence:** Each capability is now described in its purpose, in its requirements file and in this table. The table already had to be edited in the re-sort.
- **Do:** Keep the table (the purposes are on a branch that is never checked out, so a reader needs it), but make each cell the purpose's "What it is" line, word for word.

#### 28. Objectives in AGENTS.md — coherent; one consequence to know
- **Where:** `AGENTS.md`, "Objectives", outside the block that ships with the kit.
- **Evidence:** This is what the owner asked: "in the kit specific agent part of the agents.md, not the one that ships with the kit". The text is word for word.
- **Consequence:** The objectives no longer travel with the kit. Requirements that lean on them ("where it costs least") still read without them. The item template already asks each item for "an objective the owner has stated for the project (its rules file ...)", so the two fit. No action.

#### 29. Loose ends on the records branch — (small)
- The follow-up `fold-the-constitution-into-the-capabilit-20261205` is still `open`. Today's work answered it.
- The follow-up `show-the-wanted-items-as-one-dependency-20261205` was set to `dropped` with the note "not a decision of the owner". The rule says dropped means "the owner said no. Add their words." It was re-filed for `planning`, which is honest, but `dropped` now has a second meaning.
- Other follow-ups still speak of the constitution (three by name).
- **Do:** Close the first with the owner's words. Tell the owner about the second.

#### 30. Rules that guarantee something no requirement states — not a requirement yet (for the owner to decide)
These were not in the constitution, so nothing was lost. By the design document's own test ("a guarantee, which the owner would want to approve before it changes, is a requirement") they look like guarantees that live only in rules:
- "Two rounds, then the owner" (`rules/findings.md`): a fourth kind of owner stop.
- "Talk to the owner in plain everyday words" (`rules/always.md` 5): the owner's standing preference.
- "A completed plan is never reopened: a fix is a new wanted item" (`cards/completion.md`, Notes).
- **Do:** Ask the owner once whether these three become requirements.

### F. Requirement or not

Most of the 43 are real guarantees with scenarios that can be checked. These are not, or only partly:

| Where | What | Why it is not a requirement | Do |
|---|---|---|---|
| `records` "The command writes what it already knows" (R4) | "The agent writes only its own judgments; whatever the command can take ... it writes itself." | How the kit is built. It is `placement.md` principle 2. | Fold its two scenarios into R2, or move to the design document. |
| `planning` R11, scenario "A task is planned" | "the files it reads and changes" | The shape of a record. Belongs in the template. | Keep "names the requirement and the proof". Cut the rest. |
| `planning` R12, scenario "Risks and assumptions" | "each assumption with whether it was checked, and each risk with what limits its damage" | The shape of a record. | Keep the statement and one scenario. |
| `planning` R10, scenario "The tasks are about to be written" | "the step that says to read the code first is printed at that moment" | Says how. Earlier text, approved through a plan. | Leave, or reword when next touched. |
| `planning` R1, scenario "Only ready items listed" | names `govkit items --ready` and two headings | Says how. Earlier text. | Leave. |
| `owner-approvals` R1, scenario "An intent to approve" | a 55-word layout of the ask | Format detail. Earlier text. | Leave. |
| `review` R2 and R4 ("What the review judges") | the judgments at each level | They repeat the record template. | Keep: the owner edited this list by hand today, so it is a guarantee to them. |
| `review` R1, `work-contexts` R1 | "more than half" | A number another project might set differently. | Keep: it came from a clause. Note it as a candidate setting. |

Scenarios whose THEN is not something that can be seen:
- `owner-approvals` R8 "Something else looks like permission": "THEN that grants nothing".
- `owner-approvals` R12 "Urgency or small size": "THEN that is no reason to skip the kit".
- `review` R3 "Cost alone": "THEN that is not reason enough".
- `completion` R2 "Ticked tasks": "THEN that alone shows nothing".
- **Do:** Say what happens instead. For example: "THEN the agent asks before it acts"; "THEN the work still begins with planning"; "THEN the level stays as it was"; "THEN the owner is still asked scenario by scenario".

### G. Wording

- **`planning` R3, "Items that depend on others".** "WHEN an item cannot be delivered before another THEN it names the item it depends on and why, or says that it depends on none". The THEN contradicts the WHEN. Write: "WHEN an item is written THEN it names each item it depends on and why, or says none".
- **`planning` R6, statement.** "their dependencies make it a single picture of what is wanted and in what order". Vague. Write: "The project has one list of wanted items, and it shows what each depends on."
- **`planning` R8, title.** "Nothing exists before the owner's yes". Too wide: the items and purposes are committed before the plan's yes, and follow-ups at once. Write: "A plan is only a draft until the owner approves it."
- **`completion` R2, "Part of a change is not accepted".** "the change is not merged as accepted". Is it merged or not? The kit has only accepted or not accepted. Write: "the change is not merged, and the owner's reasons are recorded as findings".
- **`owner-approvals` R9, title.** "stopped three times", then a scenario says two. Write: "The owner is stopped only to approve what is wanted, to approve the plan and to accept the change."
- **`owner-approvals` R6, statement.** 38 words, three conditions. Split it.
- **`work-contexts` R1, statement.** "would crowd that session's context and cost more; ... would cost more than the work". Two "cost more" with different meanings.
- **`review` R7.** Scenarios of 30 to 37 words; "it goes to the execute step" names a step.
- **One word, several meanings.**
  - "check": a review level (`review` R2), the run before the owner is asked (`owner-approvals` R6), the project's check (`completion` R1), the mechanical check (`review` R4).
  - "review": the activity, one of its three levels, and the capability. "At the level review" is hard to read aloud.
  - "planning": the action (`owner-approvals` R4, "Planning stops ...") and now a capability.
  - The same actor is "the planner", "the planning session" and "the agent". The same helper is "a worker", "a fresh worker", "a fresh reviewer", "a research worker".
  - **Do:** Pick one word for each and add it to the definitions. "The owner's check" or "the pre-ask check" for the second sense of check would help most.
- **"policy".** `design.md`: "A policy has no place of its own." `records` R6 still says "The requirements and policies that govern the project are written once, in the capability they belong to". Drop "and policies".

---

## The owner's intent, statement by statement

| # | The owner's words | What answers them | Verdict |
|---|---|---|---|
| 1 | "the review should also look at the capabilities. And their requirement" | `review` R2: "the reviewer reads together the capabilities the change touches and their requirements". Also the plan ledger's Read instruction, and the command prints "Requirements now" whole to the review. | Met. The plan-review card's purpose line and the design table's Plan review row still give the old list. |
| 2 | "just directly convert it ... I don't really think changing documentation is the best use of governance framework" | Three direct commits, each quoting the owner. | Met. |
| 3 | "Where does policy belong vs requirements / capabilities ?" | `design.md`: "A policy has no place of its own. A guarantee ... is a requirement ... A value that another project might choose differently is a setting. Advice on how to make a judgment is guidance". | Met as an answer. `placement.md` was not brought in line (finding 24). |
| 4a | "wanted items ... have dependencies with each other, and we can track them as an overall portfolio graph. For planning, it's a planning tool" | `planning` R6 "The wanted items are one set, planned as a whole". `govkit items` shows each item, its state and what it depends on (checked by running the read-only listing). | Met as a list. A drawn graph is a follow-up, still waiting for the owner's yes. |
| 4b | "research also should be proportional to ... the task at hand ... would need to delve into a lot of external sources" | `research` R3. | Written, but the kit does not do it yet (finding 2). |
| 4c | "Tasks go to a fresh worker unless it's like a small task ... It's really a question of efficiency. And context." and (5) "Goes to the fresh worker when doing it in the planning session would crowd that session's context and cost more money." | `work-contexts` R1, statement almost word for word. | Met in the statement. The default "unless" was lost and the kit's texts still ask the old question (finding 3). |
| 4d | The four lines on cards, records, helpers and routes: "Does this belong in capabilities and requirements ?" | `design.md`, "The parts and what each is for". Not requirements. | Met. The owner's lines were corrected as asked ("what evidence must be recorded" moved from cards to records). "Only a route commits" was added and is not true (finding 25). Rules and Settings were added. |
| 4e | "follow-ups are really about self-improvement that every and all possible opportunities for self-improvement should be identified ... always considered in during planning" | `planning` R5 "Every opportunity to improve is offered as a follow-up"; scenario "it always reads the open follow-ups". | Mostly met. The requirement covers what the agent "notices". The owner said "identified". No record asks the agent to look for improvements, so "every" rests on chance. A one-line question in the evidence and review records would close this. |
| 4f | "It should identify all of those questions, stop, and get all of the feedback it needs at once." | `owner-approvals` R9, "Several things to ask in one action". | Written, but the always-on rule says the opposite (finding 1). |
| 5 | "should this just become a project document? And should it maybe be renamed ..." | `govkit/design.md`, "How govkit is built". | Met. It is still partly normative (finding 23). |
| 5 | "it's offered as a follow-up because we don't record them all. The user has to agree." | `planning` R5: "it is kept only if the owner agrees, and the owner's words are recorded with it". | Met. |
| 5 | "Yes, you all your other recommendations." | Not checkable: I was not shown the recommendations. | Not checked. |
| 6 | "Design is good. Maybe the definitions belong in there ... the objectives, they're normative ... in the kit specific agent part of the agents.md, not the one that ships with the kit." | Definitions in `design.md`, word for word. Objectives in `AGENTS.md` above the shipped block, word for word. | Met. |
| 7 | "there's stuff in the completion capability that doesn't belong there. That's more about planning and implementation." | `completion` now has three requirements, all about the ending. | Met, except the follow-ups scenario (finding 4). The branch went to `work-contexts`, where it does not fit (finding 16). |
| 8 | "All of wanted items and planning and even follow-ups, they all belong in planning." | `capabilities/planning.md`, 12 requirements. | Met. Left outside: the follow-ups scenario in `completion`; "Capabilities proposed" in `owner-approvals` R4; "A new rule for the project" in `records` R6. |

The owner's standing preferences: structural validation only is now `records` R3. One decision per yes is `owner-approvals` R7. Review in proportion is `review` R3. "No budget line or stop per change; cost is measured afterwards" and "plain everyday language" are not requirements anywhere (finding 30).

---

## Principles for capability boundaries

A capability is "one area of what the project does" (the kit's definition). These tests are for an agent that must decide where a requirement goes, or whether to create, split or combine.

**Use them in this order.** To place a requirement: 1, then 3, then 4. If no capability takes it: 2, then create. To split: 6 raises the question, 2 and 5 answer it. To combine: 5 and 7. Before any move: 8.

1. **Is it a requirement at all?** (the gate)
   Test: would the owner want to approve it before it changes, and can someone see whether it holds? If it is a value a project sets, it is a setting. If it is advice on judging, it is guidance. If it describes how the kit is built, it is design.
   Example: "The command writes what it already knows" (`records` R4) describes how the kit is built.

2. **One question per capability.** (the purpose test)
   Test: write the purpose as one sentence that answers one question the owner would ask. If it needs "and" to join two questions, it is two capabilities. If a requirement does not answer the question, it belongs elsewhere.
   Example: `owner-approvals` answers "what only the owner decides" and "how the owner is asked": two questions.

3. **File it under the thing its THEN is about.** (the ownership test)
   Test: read the THEN line. Which thing must be so: an ask, a plan, a review, a record, the work's place, the ending? That thing's capability holds it. Not the step where it happens, and not the card that does it.
   Example: "THEN those follow-ups are recorded as taken" is about follow-ups, so it goes to `planning`, not `completion`.

4. **Say it once.** (the same-WHEN test)
   Test: before adding a scenario, search every capability for the same WHEN. If it is there, change that one. Another capability may name it; it never restates it.
   Example: "more than half of the approved meaning is replaced" has two scenarios in two capabilities with two results.

5. **What changes together stays together.** (the next-change test)
   Test: think of the next likely change to this guarantee. Which other requirements would have to change with it? Those belong in the same capability. Requirements that never change for the same reason belong apart.
   Example: moving the moment the branch is made would edit `planning` R8, `work-contexts` R5 and `completion` R1.

6. **Short enough to read whole.** (the size test)
   Test: past about ten live requirements or 200 lines, look for a seam with tests 2 and 5. Below three requirements, ask whether it is a real question of its own. Thin is fine when it has its own record and more than one user. Size alone never decides.
   Example: `research` has three requirements, its own record, and two users (planning and review): keep. `owner-approvals` has ten and 207 lines: look.

7. **One meaning per word, and no capability that needs another open to be read.** (the vocabulary test)
   Test: if two groups of requirements in one capability share no nouns, there is a seam. If one capability cannot be understood without another open beside it, combine or move the shared part. If one word means two things across capabilities, fix the word before moving anything.
   Example: "check" means a review level in `review` and the run before an ask in `owner-approvals`.

8. **Move rarely, move whole, and the owner's word wins.** (the stability test)
   Test: move a requirement only when a test above fails, and say which. Move it with its text and scenarios unchanged and its plan mark kept. Update both purposes and leave a "Moved to" stub in the same change. A boundary the owner has set is not re-opened by these tests.
   Example: the owner said "All of wanted items and planning and even follow-ups, they all belong in planning." Test 7 sees a seam there; the owner's word stands.

**Sources.** Read in full: OpenSpec's agent instructions (`openspec/AGENTS.md` in Fission-AI/OpenSpec), "Capability Naming": "Single purpose per capability", "10-minute understandability rule", "Split if description needs 'AND'", and "Prefer modifying existing specs over creating duplicates". These stand behind tests 2, 4 and 6. Used from search summaries and general knowledge, not read in full today: Robert Martin's common closure principle ("classes that change together belong together") and single responsibility ("one reason to change") for tests 2 and 5; Parnas, "On the criteria to be used in decomposing systems into modules" (1972), for test 5; Evans's and Fowler's bounded context and shared language for test 7; cohesion and coupling (Constantine and Yourdon) for tests 5 and 7. Test 3 and test 8 are my own, drawn from what went wrong here.

**Where this guidance should live.**
- It is advice on how to make a judgment, so by `design.md` it is guidance, not a requirement. Two parts are already guarantees and stay requirements: `planning` "A requirement lives in one capability" and "A new capability needs a reason".
- The judgment is written in the approval entry of the governance ledger, section "Capabilities and overlaps" ("Why each requirement belongs to the capability it is in"). It is judged again by the review of an intent, section "Sound and minimal" ("Is each requirement in the right capability"). Two actions judge by it. So by `design.md` ("or in a rule when several actions judge by it") and by `placement.md` row 6, it is a **rule**: `govkit/rules/capabilities.md`, about 25 lines, loaded by the planning steps `scope` and `shape-requirements` and by the review of an intent. The two record sections keep their question and name the rule in one line.
- It ships with the kit, so its examples should be general. The examples above are for this report.
- Direct work is how the capabilities were changed today, and no card is loaded then. Add one line to this repository's own part of `AGENTS.md`, next to the line about `placement.md`: read the rule before editing `capabilities/` directly.
- `placement.md` principle 6 asks for evidence that a text is needed. The evidence is today: the owner had to correct the sorting twice (statements 7 and 8), and this review found nine overlaps.

### What the principles change in the seven capabilities

| Capability | Test that fails | Change |
|---|---|---|
| `owner-approvals` | 2 (two questions), 6 (largest file). The four authority requirements also hold outside any change and change rarely; the ask requirements were changed by three plans in two days (5). | Split: `authority` takes R8, R10, R11, R12. `owner-approvals` keeps the stops and the asks, and takes the full list of what each ask shows (3, 4). |
| `planning` | 7 sees a seam between the items and the plan. The owner has decided (8). | No split. Takes the follow-ups scenario from `completion` and "A new rule for the project" from `records` (3). R4 and R7 become one requirement (4). Loses "The owner sees them" (4). |
| `research` | none. Thin, but passes 6. | Keep. |
| `review` | 4 (finding stated twice; "more than half" stated twice). | Keep. Takes the one "more than half" scenario. Loses "The level is put to the owner". |
| `work-contexts` | 2 (R5 does not answer its question), 5 (clause 17 in three places), 6 (two live requirements, three stubs). | Widen and rename to the stage it covers: carrying out the tasks. Holds where a task is done, what a worker returns, and the change's branch. |
| `records` | 1 (R4 is design), 3 (R6 is not about records). | Keep R1, R2, R3, R5. Fold R4 into R2. R6 leaves. |
| `completion` | 3 (follow-ups scenario). | Keep three requirements, without that scenario. |

---

## Recommended breakdown

Eight capabilities. Names in quotes are the requirement names as they are now. Everything here needs the owner's approval; it is a recommendation only.

| Capability | The one question it answers | Requirements it would hold |
|---|---|---|
| `authority` (new, from `owner-approvals`) | What may the agent do without asking, and when does the kit apply? | "Only the owner's words are authority"; "A change to what the owner approved needs the owner's approval" (without "The owner's own text"); "A waiver is recorded as a waiver" (rewritten, finding 6); "The kit governs changes to what the project must do" |
| `owner-approvals` | When is the owner stopped, how are they asked, and what is recorded as their answer? | "An approval is a plain summary" (with the full list of what each ask shows); "The minimum is shown before the approval"; "Planning stops only where a decision is needed" (without "Capabilities proposed"); "What is recorded as approved is what was shown"; "Every ask can be answered with one word"; "The owner is stopped three times, and otherwise only when needed" (with the intent as a conversation; one scenario on asking together) |
| `planning` | What is wanted, in what order, and how will one piece be built? | Items: "A wanted item is one outcome"; "The wanted items are one set, planned as a whole"; "The owner is told what can be done next"; "A stale item is shown as stale". Placement: "A requirement lives in one capability" merged with "A new capability needs a reason" and `records` R6 scenario 1. Follow-ups: "Every opportunity to improve is offered as a follow-up" (with the corrected "taken" scenario). The plan: "Nothing exists before the owner's yes" (renamed); "The meaning is measured by what the owner will observe"; "A plan says what else was considered and what it assumes"; "Tasks are written from the code they change"; "Each task says what it serves and how it will be shown"; the documents half of "What governs is written once", if the owner keeps it as a requirement |
| `research` | What does a recommendation rest on? | "Every recommendation rests on research" (with the "none needed" case); "Research is kept in one growing record"; "Research is in proportion to the task" |
| `review` | How is written work checked, and what happens to what a check finds? | "Everything written is checked at least once, and the ledger attests to it" (with the one "more than half" scenario); "The plan is reviewed as hard as the change deserves"; "Review is in proportion"; "The delivery is checked mechanically, then reviewed against the plan"; "A fresh reviewer sees the work, not the author's account of it"; "Findings are settled where they are raised"; "A correction goes only as far back as it must" |
| `execution` (now `work-contexts`; the owner's word was "implementation") | Who carries out the tasks, where, and where is the work kept? | "Tasks are carried out where it costs least" (with the default restored; scenarios 1 and 2); a short "A worker returns its result and commits nothing"; "A change's work is kept on its own branch" (without "nowhere else") |
| `records` | What is written down, and when is a record complete? | "Decisions, approvals and evidence are committed"; "A complete record is what lets an action go on" (with the two scenarios of R4); "A command checks a record's form, and a reader judges its content"; "Records are safe to keep" |
| `completion` | How does a change end? | "A change reaches the default branch only when the owner accepts it"; "The owner accepts what they can observe"; "Acceptance changes the requirements exactly as the items say" (two scenarios) |

**If the owner wants the smallest change instead:** keep seven capabilities and the names. Do findings 1 to 8 (make the requirements true), 9 and 13, move the follow-ups scenario to `planning`, state "what the owner is shown" once, rewrite the three purposes, and correct `design.md` and the trace. The split of `owner-approvals` and the rename of `work-contexts` can wait; they improve reading, they do not fix an error.

**Order I would do it in:** first the untrue ones (1 to 8), since each is a small edit to a rule, a template or a scenario. Then one list to the owner with the decisions only they can make: findings 6, 10, 11, 13, 15, 30, and the breakdown. Then the tidy-up (17, 22 to 27, 29).

---

## Appendix: clause by clause

| Clause or section | Where it is now | State |
|---|---|---|
| Preamble ("must serve a clause"; one table; only the owner changes it) | `design.md` opening; `AGENTS.md` "In both"; `trace.md` | Kept. Trace incomplete (26). |
| Objectives | `AGENTS.md` "Objectives" | Kept, word for word. Per-clause tags dropped (12). |
| Definitions (17) | `design.md` | Kept, word for word. One cross-reference updated. |
| 1 Only the owner's decision is authority | `owner-approvals` R8 | Kept. |
| 2 Three owner stops | `owner-approvals` R9, R4 | Kept. |
| 3 A change to protected meaning needs approval | `owner-approvals` R10; `review` R7 | Kept. One scenario invented (13). |
| 4 Waivers | `owner-approvals` R11 | Kept; widened to "or a scenario" (6). |
| 5 The owner is asked as little as possible | `owner-approvals` R9 | Kept. The intent exception lost (9). Not yet true (1). |
| 6 Every recommendation rests on research | `research` R1, R2, R3 | Kept. R3 changed on the owner's words; not yet true (2). |
| 7 Minimum sufficiency | `planning` R2; `owner-approvals` R3, R4; `review` R2 | Kept for items and tasks. Thinner for a purpose and a meaning (12). |
| 8 A wanted item is one outcome | `planning` R2 | Kept. |
| 9 The owner approves a plain summary | `owner-approvals` R1, R6; `review` R2 (the level check) | Kept. |
| 9a The intent says what can be done next | `planning` R3 | Kept. Wording muddled (G). |
| 10 Everything written is checked | `review` R1 | Kept. |
| 11 The plan is reviewed as hard as the change deserves | `review` R2 | Kept, with the owner's addition. |
| 12 The delivery is checked mechanically, then reviewed | `review` R4 | Kept. Checked against `deliver.mjs`. |
| 13 Review in proportion | `review` R3; `work-contexts` R1 (models); `research` R3 | Level rules kept and true (`level.mjs`). Factors moved to a rule (11). "The least by default" lost (10). |
| 14 Separate contexts where they save | `work-contexts` R1 | Kept; reworded on the owner's words; default lost (3). |
| 15 Decisions, approvals and evidence are committed | `records` R1 | Kept. |
| 16 A complete record is the proof | `records` R2; `planning` R11 | Kept. The trace to a scenario is weaker (12). |
| 17 Work happens on its own branch | `work-contexts` R5; `completion` R1; `planning` R8 | Kept, in three places (16). |
| 18 Completion is observable | `completion` R2, R3 | Kept. |
| 19 Records are safe to keep | `records` R5 | Kept. Nothing delivers it (8). |
| 20 Document what governs | `records` R6 | Kept. Misplaced (19). |
| 21 A requirement lives in one capability | `planning` R4, R7 | Kept. |
| 22 Findings are settled where they are raised | `review` R6, R7 | Kept. |
| 23 Noticed work becomes a follow-up | `planning` R5 | Kept; strengthened on the owner's words. |
| 24 The kit applies to protected meaning | `owner-approvals` R12 | Kept. |
| The action model | `design.md` "The parts ..." and "The actions" | Table kept and not true of the kit (25). The sentence on the action schema dropped; no guarantee lost. |
| How guidance is delivered | `design.md` | Kept, with the new answer on policy. Disagrees with `placement.md` (24). |
| What the kit does not guarantee | `design.md` | Kept. Bullet 4 now contradicted (25). |

The three earlier files: every earlier requirement is present with its text unchanged (compared by program), except two that were changed on purpose: `work-contexts` "Fresh workers by default" (now "Tasks are carried out where it costs least") and "The delivery review observes each proof" (now a command runs the proofs; see `review` R4). All of their scenarios can be found again, except "A first review" by a fresh worker, which the levels replaced (12).

---

## What I did not check

- **I ran no tests** and no `bin/govkit` command. I called two of the kit's read-only functions directly (the requirements parser and the item listing) and read the code.
- **The 135 scenarios were not each checked against the kit.** I checked the ones that make specific claims: about 30, named in the findings and the appendix. The earlier requirements (`owner-approvals` R1 to R7, `planning` R1) I took as true, since each was delivered through a plan.
- **What "your other recommendations" were** (statement 5). I was not shown them, so I cannot say whether they were all carried out.
- **Whether the owner saw the seven purposes** before they were recorded as approved.
- **`govkit/PLAN.md`, `govkit/needs.md`, `govkit/standards/`, `govkit/docs/` other than `placement.md` and `what-every-record-asks.md` (which I only sampled), `README.md`, `docs/`, and the `legacy/` folder.** `README.md` still describes the old kit.
- **The follow-ups on the `records` branch**, beyond the three named in finding 29. Others may also be answered or out of date after today.
- **Whether the cards and rules still serve the reworded requirements in every detail.** The trace check was by requirement name only.
- **The outside sources.** Only the OpenSpec file was read in full. The others I cite from search summaries and general knowledge.
- **The scratch-test and example-run documents** in `govkit/audit/` and `govkit/docs/`, which would show how an agent actually behaves under these requirements.
