# Review of change testing-standard (Fable 5.2 medium, third pass, 2026-12-03)

Read in full: proposal.md, design.md, tasks.md, the spec delta, the six drafts, evidence/trace.md, the placement model, and in the trial framework (`/tmp/ts-trial/.openspec-kit/framework.md`) the static rules, the `evidence.*` and `verification.*` rules and the cards change.write, review.planning, change.execute, execute.worker, review.delivery and change.complete, compared with the base framework. I also read the accepted spec `test-suite-contract` and ran the trial's `render.mjs --sizes` (read-only; it confirmed the measured sizes).

The three points I would settle first: the owner's decisions have no stop to be asked at (O1); the kept paragraph "Cheap checks stay light" and the kept spec requirements contradict the new standard in places (O3, O6); and the "Start" paragraph is not in the form of the other rules (P6, W4).

## Placement

**P1 · Table row 1, "A plan has a Tests section" → command. Right, with one repeat.** The refusal message of task 1.1 names the repair, so question 1 of the test holds once task 1.2 builds it. C2 describes the check in the readiness list of `write-plan`, which is that list's existing pattern. The plan template's comment "Plan readiness refuses a plan without this section, or with it empty" is a third home: remove it from T1 (`repeats`: C2, and the command's own message).

**P2 · Table row 2, the added large test at completion → card, marked. Right.** C6 and C8 are one action's check, and the trace row carries the mark. But see P3: the boundary behind it is now stated on five cards and in no rule.

**P3 · "Add no large test the plan does not name" belongs in the shared rule.** The old rule held it ("Large tests. A change keeps only the large test its plan names …; add no other"). The merged rule drops it, and it now lives only on cards: C3, C4, C5, C6 and C7, and in T1. A boundary that five actions apply is question 3 of the test, stated once. Put one sentence in the rule's large-test paragraph (W5 gives it), and the executor lines may then keep it as the one boundary that "must hold even if the rule is not fetched" (placement model, "The line that names a fetched rule").

**P4 · The claim-test clause on C4 and C5 repeats the rule.** "Change a claim test after the task that committed it only as a plan correction says" is the rule's own sentence ("changed afterwards only by a plan correction"), and the executor has just printed the rule on the same line. The fetch line may add one sentence, not three clauses. Keep the large-test boundary (P3) and the quarantine step (P10); remove the claim-test clause as `repeats`, or keep it knowingly as a second home (D5).

**P5 · Table rows 5 to 8, the rule's judgment → shared rule. Right for most sentences; four belong elsewhere.**
- "The project keeps a time target for its everyday run." A declaration. The testing-guide template holds it ("Time target"), and "Growing" refers to it. `held` by the template; remove from the rule, or keep it knowingly (D6).
- "Lane time is watched as a trend." No action watches anything: no card step reads lane time. It is a declaration the template holds ("Lane time: where the trend is kept"). Remove (`held`), or name who judges it and when; the cost review of C7 is the only candidate.
- "Lane times are judged on one named reference machine." The template holds it ("Reference machine"). It also conflicts with the template's own header and the accepted spec, which ask for a named machine at every level (O7).
- "Left out." A list of what a rule does not say is neither a boundary nor a judgment an action applies. `verification.by-risk` already refuses tests "for test count, coverage, ceremony or apparent rigor", and the design's Non-goals hold the rest. The proposal's approved outline names this paragraph, so removing it is the owner's call (D7). If one part stays, keep "no test-first method": the claim-test sentence is the only place a reader could infer one.

**P6 · "Start" is twelve sentences under one bold title; the other rules use one bold-titled paragraph per judgment.** The owner's principle is that rules follow the form of the existing rules. It also hides a structural fact: the kept paragraphs (Text assertions, Cheap checks, Broad runs, Fixtures, Cleanup) apply to every project too, yet sit outside "Start", after "Left out". Recommended form (W4): the level-free judgment as its own bold-titled paragraphs first, new and kept together; then "Start" as a short paragraph that says all of the above applies at every level, with its reason and how a project moves up (this absorbs "Choosing a level"); then "Growing", "Large", and "Left out" last if it stays.

**P7 · Terms are not "defined where they are used" (table row 15).** The rule never says "claim test", yet C3, C4, C5, C7 and T1 all use the term; an executor who prints only the rule meets it undefined. W4 adds the two words. "Slow lane", "everyday run", "lane", "limit" and "budget" are also used undefined in the rule; the testing-guide template gives their shape but an executor in a project with no guide never sees it. A half-sentence each for "slow lane" and "everyday run" would do; I did not add them, because that adds text (D8).

**P8 · Table row 4, the testing guide's declarations → template. Right for the shape; the template also holds policy.** These are norms, not shape:
- "each timeout: about twice its budget, or a floor for each size if that is higher";
- "run on the lowest runtime version the project supports";
- "long tests run only in the slow lane" (Time classes), which repeats the rule's "Growing";
- "and before each release when the project has a release process" (Slow-lane record);
- the size definitions "(in-process)", "(local processes, temporary folders or repositories)", "(network, real services, a whole system)": small and large are also defined in the rule, medium only here.

The repeat of "Growing" should go (W9). The others are stated once, so they pass "one home"; but under the owner's principle ("rule prose holds policy; a template holds shape") the twice-the-budget norm, the lowest-runtime norm and the three size definitions are policy and would sit in the rule. That costs rule weight, so it is a decision (D9).

**P9 · The template's "Every level" asks Start for tooling.** "Limits list … the check that compares it with the merge base" is a check a small project does not have. The design's goal and the spec scenario say a project meets Start with no new tooling. The comparison enforces "limits only go down", which the rule places at Growing: move that clause to the Growing section of the template, or write it as "where one exists" (W10). The same question applies to "prints the path of its full log" under Failure reporting, which the accepted spec requires of every project; I left it.

**P10 · Table row 11, quarantine → executor cards. Right, and the two lines rightly differ** (the supervisor adds the follow-up, the worker names it in its return, as preamble `follow-ups`, "Workers", requires). But the template's Quarantine item then repeats kit mechanics: "where the follow-up that names it is kept" is not the project's to declare; the kit's follow-up list holds it. The project declares only how its runner skips a test (W11). The guide draft's "Quarantine" line also restates the rule ("never rerun until it passes") in a section that says it "does not repeat the rule".

**P11 · Table row 9, C1's second sentence is in the wrong step.** "A plan that sets the project's level, or changes what its testing guide declares, writes the guide in the form of …" is about a document. On this card documents are decided and drafted in `plan-documentation` ("draft in full every document the decision names") and applied by execution; `write-plan` writes specs and tasks. Move the sentence to `plan-documentation` and say "drafts" (W7). The template header's "Written by change.write when …" is then a second home for the same statement; remove it there (W8).

**P12 · Table row 12, cost review and changed lines → review.delivery's card. Right, with three defects.**
- The shape of the cost review ("what each costs and why no cheaper test proves its claim") is stated on C7 and again in the template's Cost review item. The template item should hold only the threshold (W12).
- "A missing cost review is a finding" has no finder. Delivery review alone writes the cost review, in its own entry; it cannot find its own omission. Either the sentence is removed, or it means that the presiding session checks an isolated reviewer's return, and should say so (D4).
- The card says "or that the project does not yet measure them", but the testing-guide template has no item where a Growing project says how changed lines are measured. The template is where that declaration belongs (D10).

**P13 · Table row 10, C3 → review.planning's card. Right, but its last sentence has no place to act** (O1), and it checks against "the project's level" where design decision 5 says "the rule" (W13).

**P14 · T1, the plan template's Tests section → template. Right.** Three shape defects:
- C3 makes "a claim with no test and no reason" a finding, but the template gives no shape for a claim that has a reason and no test (W14).
- "For the owner's decision" lists the five decisions again; the rule and its Summary already list them. A prompt in a template is tolerable, but it is a third list to keep in step. W14 points to the rule's paragraph.
- "as `Large test: <path>`" inside a bullet titled "Large tests" reads double. If the marked later command (C8) is meant to parse the line, say so in the design; if not, "each large test's path" is enough (D11).

**P15 · Table rows 13 to 15 (removed). Right**, subject to P7 for row 15. The spec delta still carries row 13's statement ("The kit's workflow checks that block SHALL be two"), which is the right home for it.

**P16 · The rule's `Applies`.** tasks.md says the rule stays `pasted` "because writing, judging and executing tests is the ordinary work of the five actions that cite it". Three steps cite it (`write-plan`, `done-items-reached`, `review-delivery`); the two executor cards fetch it with a line and do not paste it (change.execute grows 0.1 KB). That mixed delivery is the base's and I would keep it; correct the sentence. I looked at splitting "Growing" and "Large" into a `fetched` rule to cut weight: it fails the first of the five conditions (a project's level is quietly true, not an event), so the rule stays whole.

**P17 · Sentences the table has no row for.** "Read the project's testing guide for its sizes, budgets and limits …" (rule, Start), the "Left out" paragraph, the Summary, the kept paragraphs, the time-target sentence and "Lane time is watched as a trend". Each needs a row in decision 9 or in the trace; P5 and O4 give my placement for each.

## Overlaps and conflicts

**O1 · The owner's decisions have no stop (conflict; the most consequential point).** The Tests section's "For the owner's decision" is written at change.write, after the meaning is approved. change.write has no owner stop for it. review.planning's `execute-now-or-hold` says "**No question.** Do not ask the owner: execution follows the approval of the meaning." C3's "Show the owner the decisions the section asks of them" sits in a review step, which an isolated reviewer may run with no owner present; and preamble `blocked-route` says an owner decision "is asked only at a step whose `Stop` permits it. At any other step it is a blocker". So as drafted, a plan with a long test or a raised limit either blocks or proceeds on a decision nobody was asked for. The accepted spec already names the home: "an explicit owner-approved planning decision" (requirement "Test-suite limits only go down …"), which in this framework is the design, approved at change.propose. D1 sets out the choice; W13 gives wording for the option I recommend.

**O2 · `verification.by-risk` against C3's "a claim with no test and no reason".** `verification.by-risk` puts the burden on the test: "Add or require an automated test only when it demonstrably reduces that named risk", and "use inspection, static checks, a real integration, runtime observations or human confirmation when they give stronger or cheaper evidence". C3 puts the burden on its absence. "The design's claims" is also not an enumerable set in this framework (the cards know done items, task proofs, and change and preserve claims of an agent-facing surface). Both rules are pasted on the same cards. Without one sentence saying that a claim proven by another method needs no test (the "reason"), plan reviews will ask for a test per design decision. Related: each claim test is also some task's `Proof:`; T1 and the "Proofs" item of `write-plan` now ask for the same check twice in one file (D2).

**O3 · "Cheap checks stay light" (kept word for word) against the new standard.** It says "no registry, score, quota or per-test form, no universal tier, and no change to every group of tests". The standard now asks every test for a size (a universal tier), a limits list (a registry), budgets per size and lane (a quota) and "says why" when not small (a per-test form). The old rule already carried sizes beside this paragraph, but the merged rule makes them the standard, in the same rule, three paragraphs apart. The paragraph needs a scope the reader can see, for example that it is about the weight of justification for a cheap check, not about sizes and budgets. I did not write it, because the paragraph is kept by decision 1 and its words were restored by an earlier finding (D3).

**O4 · "The testing guide" (kept) against the new sentences about the guide.**
- Two sentences in two paragraphs now tell the reader to read the guide: Start's "Read the project's testing guide for its sizes, budgets and limits …" and the kept "When a project-owned testing guide exists, consult it …". One home: W6 joins them.
- The kept "Plan a guide update only when a family's purpose, protected risk, apparatus, trigger, limitation or reconsideration condition changes" contradicts C1, which has a plan write the guide when it sets the level or changes a declaration. W6 widens the list; that is a change to a kept paragraph (D3).
- The fold dropped "per-test criteria": the old paragraph read "its sizes and per-test criteria"; Start reads "its sizes, budgets and limits". Yet C3 and C7 still open with "Apply the project's per-test criteria", and the testing-guide template has no such item. The term now points at nothing. Either restore the two words in the rule (W6 does) and add a template item, or reword both cards to "the project's testing guide" (D12).

**O5 · "Limits only go down" against "only the owner decides to raise a limit".** Read side by side the two sentences contradict each other, and the first sits at Growing while the second holds at every level, so at Growing it adds nothing a reader can state. The accepted spec's wording reconciles them: "limits only go down without an owner-approved planning decision". W4 uses it. Whether the sentence belongs at Growing at all is D13: the accepted requirement applies it to every project.

**O6 · Accepted spec requirements the delta leaves stale.** The delta modifies two requirements. These stay as they are and no longer match:
- **Purpose**: "Define the test-suite contract in this repository's testing guide (`docs/testing.md`)". The contract is now the rule and the template.
- **"Test-suite limits only go down without an owner-approved planning decision"**: "The contract SHALL state that an ordinary change may only lower or remove limits and limits-list entries. Raising a limit, adding an entry or widening an exemption … no change may bypass the check by itself." After the change no text called "the contract" exists; the rule covers raising, covers "adding an entry" only as a long test, and nothing states "widening an exemption" or "may not bypass the check" outside this repository's own guide.
- **"The slow-lane record and release rule are conditional"**: it requires `docs/testing.md` to define the record and to require it "only of a project that has large tests". The template now asks it of every Growing project, including one with long tests and no large ones. This is why guide draft G3 keeps four sentences of guidance for other projects ("A project with large tests keeps a record …") inside a section that says it only states this repository's facts.
- **"Each project chooses its own numbers"**: "the contract SHALL fix which limits exist … on a named reference machine", at every level (see O7).
- **"Projects that share a host share one test lock"**: unchanged and consistent; the rule's "time spent waiting for a shared lock never counts" sits at Large while the spec and this repository (Growing) apply it now. Not a contradiction, but the level is arguable.

The delta should modify the first four, or the design should say why they stand.

**O7 · The reference machine is at two levels.** Rule, Large: "Lane times are judged on one named reference machine". Template header, every level: "the project's own content and numbers, measured on the machine it names". Guide draft, a Growing project: "measured on its reference machine, this 4-CPU VPS". Accepted spec: every project. Either the Large sentence means something more (timings from other hosts are not used to judge), and should say so, or it repeats an every-level declaration and goes (P5).

**O8 · "Agents never run the slow lane" against `tasks done` on change.execute.** The route says "this session runs the tests that cover what was changed … and records each command and its result". When what changed is a large or long test, the rule forbids the run and the route asks for it. `verification.observable-completion` ("planned proof is not an observed result") then leaves the task without proof. Nothing says what the executor records instead, or who runs the test before the review (the template's "who starts the slow lane" is the project's answer, but no card reads it). Also, the sentence is at Growing; at Start a large test "runs only in the slow lane" with no word on who runs it (D14).

**O9 · Quarantine against the executor's own boundaries.** `do-here` says "never omit or redefine an approved requirement, task, safeguard, document or proof obligation", and the rule says a claim test changes only by a plan correction. C4 and C5 let the executor skip any flaky test. If the flaky test is a claim test or a task's proof, the line conflicts with both. "Fixed" also has no bound: fixing a flaky test the change did not touch is outside the task's scope under `build.coding` ("unrelated pre-existing cleanup is noted as a follow-up"). The line needs its exception stated (D15).

**O10 · "Long test" has two definitions.** Rule: "a test over its time budget (a long test)", at every level. Template, Growing: "Time classes. Short, moderate and long, as this project measures them". In the first a test is long by exceeding its size's budget; in the second by falling in a time class the project defines. They can disagree for the same test, and the owner's decision hangs on the term (D16).

**O11 · The grace-period sentence does not say which checks it governs, and this change is a case.** "A check that tightens states its effect and gives changes already under way a grace period" sits at Large. This change adds a tightening kit check (plan readiness) to a repository at Growing, with no grace period; the meaning correction removed it on the ground that any plan can add the section. If the sentence is about a project's test checks only, say "a test check"; if it is general, it does not belong to one level (D17).

**O12 · The old id and the old line.** In the trial framework `verification.proportionate-tests` remains only in the new rule's Kit source, which is right. `Allowed large test` is gone from the framework. Elsewhere in the trial: `.openspec-kit/trace/table/rules.md` keeps the section heading `## verification.proportionate-tests` beside the new rows, which is correct only if that table keeps a section for a removed rule (check against how the table treats other merged rules); `docs/card-weight.md` names it once, correctly; `reference/` and `trace/m1/` name it as history. `templates/examples/change-ledger-run.md` (lines 271, 286) and the `tasks done` route (framework line 867) still say "the project's testing guidance", the old rule's term; the new rule says "testing guide". Harmless, but it is one thing under two names on the same card.

**O13 · cards-draft.md misnames a step.** Its opening says the `Ref` line of `plan-faithful` cites the rule. The step that cites it is `done-items-reached` (trial framework line 1111; trace table rows 342 and 343). `plan-faithful`'s Ref does not cite it, though its item (k) applies it. The rule reaches the card either way; either add it to `plan-faithful`'s Ref or correct the draft's sentence.

**O14 · Guide draft against C7.** G3's Cost review covers "a test the delivery adds or changes"; C7 covers tests "the delivery added or flagged as slow". Align them (W12 uses "added or changed").

**O15 · "Level" in two senses in the Summary.** "at the cheapest level that proves it" (a test's level) and "one of three levels" (the project's) sit in adjacent sentences. The Start paragraph no longer uses the first sense. W1 removes it.

## Final wording

Card weight first. The rule's new text is the judgment itself; I found no wording that shortens it materially while keeping every condition. The form of W4 costs about 0.3 KB more than the draft (five bold titles). The removals of P5 (time target, lane-time trend, reference machine, "Left out") give back about 0.3 KB; P4 gives back about 0.1 KB on each executor card. A real reduction needs a decision to drop meaning, not better sentences.

**W1 · Rule, Summary.** One sense of "level"; "sets" for "changes", since the paragraph says "set or change".

Current:
> Keep a test only while it protects a named behaviour against a credible risk, at the cheapest level that proves it. A project works at one of three levels, Start, Growing or Large, and moves up only when a measurement shows the need. Only the owner allows a long test, raises a limit or budget, moves tests between lanes, deletes a quarantined test or changes the level.

Proposed:
> Keep a test only while it protects a named behaviour against a credible risk, and is the cheapest test that proves it. A project works at one of three levels, Start, Growing or Large, and moves up only when a measurement shows the need. Only the owner allows a long test, raises a limit or budget, moves tests between lanes, deletes a quarantined test or sets the level.

**W2 · Rule, "What the owner decides".** "Each on a measurement" read as belonging to the last item only.

Current:
> **What the owner decides.** The owner does not approve ordinary tests, as they do not approve code: planning and review judge them. Only the owner decides to allow a test over its time budget (a long test), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, and to set or change the project's level, each on a measurement.

Proposed:
> **What the owner decides.** The owner does not approve ordinary tests, as they do not approve code: planning and review judge them. Only the owner decides, each time on a measurement, to allow a test over its time budget (a long test), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, and to set or change the project's level.

**W3 · Rule, "Choosing a level".** Folded into "Start" in W4. If the planner keeps it as its own paragraph:

Current:
> **Choosing a level.** Every project with tests starts at Start, the level of a project whose testing guide names none. It moves up only when the next level's entry condition holds and is measured, never in case it is needed.

Proposed:
> **Choosing a level.** A project with tests is at Start until its testing guide names another level. It moves up only when the next level's entry condition holds and has been measured, never in case it is needed.

**W4 · Rule, "Start", "Growing" and "Large".** The form of the other rules (P6); "claim tests" named (P7); "these habits" given something to refer to; "From here one run becomes several per change" made plain; the limits sentence reconciled with the owner's decision (O5); "blocks" given its object. Every condition is kept. The sentence about reading the guide moves to W6. In the rule these paragraphs follow "What the owner decides"; the kept paragraphs "Text assertions" to "Cleanup" come between "Hangs and flaky tests" and "Start".

Current:
> **Start: every project with tests.** Test suites seldom grow slow or untrusted from one bad decision, but from many reasonable ones with no number attached; these habits cost almost nothing. Each test proves one named behaviour that no other test already proves, through the code's outside interface, so that reorganising the code does not break it. It is small, running in-process, unless it says why no small test proves its claim; it passes from a clean checkout. A large test, one that crosses into the network, real services or a whole system, is justified only when no smaller test proves its claim; it runs only in the slow lane, and its effects stay inside the change's approved effect envelope. The tests that guard the design's claims belong to the plan: each is committed before the code it guards and changed afterwards only by a plan correction, so the claim does not bend to the code. Unit tests follow how the code is divided, which is settled while writing it, so the executor writes them with the code. A bug fix is proven by a test that fails on the old code. A timeout catches a hang; a slow test or run is reported, never failed. A flaky test, one that passes and fails on the same code, is fixed or quarantined, never rerun until it passes. Read the project's testing guide for its sizes, budgets and limits, and apply them to every test you add or change. The project keeps a time target for its everyday run.
>
> **Growing.** Enter when the everyday run is over its time target, several agents share one host, or a release depends on the tests. From here one run becomes several per change, and on a shared host each run slows the others. Long tests, like large ones, run only in the slow lane, which agents never run. Limits only go down, and tests that move between lanes meet every limit of their new lane. Selecting tests by changed path is relied on only once real changes show that it runs a test for every changed path. Lane time is watched as a trend.
>
> **Large.** Enter when lane time or selection keeps slipping despite Growing, or timings vary too much between hosts to judge. At this size wall time on a shared host is too noisy to judge by, and a check that tightens catches changes already under way. A time budget blocks only a suite the change selects, and only once its measured noise is under half its headroom; time spent waiting for a shared lock never counts. Lane times are judged on one named reference machine. A check that tightens states its effect and gives changes already under way a grace period.

Proposed:
> **One behaviour, small by default.** Each test proves one named behaviour that no other test already proves, through the code's outside interface, so that reorganising the code does not break it. It is small, running in-process, unless it says why no small test proves its claim, and it passes from a clean checkout.
>
> **Large tests.** A large test crosses into the network, real services or a whole system. It is justified only when no smaller test proves its claim, it runs only in the slow lane, and its effects stay inside the change's approved effect envelope.
>
> **Claim tests and unit tests.** The plan owns the claim tests, the tests that guard the design's claims: each is committed before the code it guards and changed afterwards only by a plan correction, so that the claim does not bend to the code. The executor writes unit tests with the code, because they follow how the code is divided, which is settled while writing it. A bug fix is proven by a test that fails on the old code.
>
> **Hangs and flaky tests.** A timeout catches a hang; a slow test or run is reported, never failed. A flaky test, one that passes and fails on the same code, is fixed or quarantined, never rerun until it passes.
>
> *(the kept paragraphs "Text assertions", "Cheap checks stay light", "The testing guide", "Broad runs", "Fixtures and harnesses", "Cleanup")*
>
> **Start: every project with tests.** Every paragraph above applies at every level. A suite seldom grows slow or untrusted from one bad decision, but from many reasonable ones with no number attached, and these habits cost almost nothing. The project keeps a time target for its everyday run. A project is at Start until its testing guide names another level, and it moves up only when the next level's entry condition holds and has been measured, never in case it is needed.
>
> **Growing.** A project enters Growing when its everyday run is over its time target, several agents share one host, or a release depends on the tests. By then each change runs the suite several times, and on a shared host each run slows the others. Long tests, like large ones, run only in the slow lane, and agents never run the slow lane. Without the owner's decision a limit only goes down, and tests moved between lanes meet every limit of their new lane. Selection of tests by changed path is relied on only once real changes show that it runs a test for every changed path. Lane time is watched as a trend.
>
> **Large.** A project enters Large when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. At this size wall time on a shared host is too noisy to judge by, and a tightened check catches changes already under way. A time budget blocks a change only for a suite that change selects, and only once the budget's measured noise is under half its headroom; time spent waiting for a shared lock never counts. Lane times are judged on one named reference machine. A check that tightens states its effect and gives changes already under way a grace period.

"Left out" stays as drafted and moves to the end, if it stays (D7). The Kit source's phrase "folded into "Start"" becomes "folded into "One behaviour, small by default" and "The testing guide"".

**W5 · Rule, "Large tests", one sentence more (only if P3 is accepted).** It restores the old rule's boundary, which the cards alone now hold. Not a rewording: it moves a statement from five cards to its one home.

Current:
> *(no sentence in the rule)*

Proposed, as the last sentence of "Large tests":
> The plan names each large test, and a change adds no other.

**W6 · Rule, "The testing guide".** One home for reading the guide (O4); "per-test criteria" restored from the old rule; the update condition no longer contradicts C1. The second change alters a kept paragraph (D3).

Current:
> **The testing guide.** When a project-owned testing guide exists, consult it with the executable inventory, prefer an existing family that faithfully covers the risk, and reject a redundant case justified only by family membership. Plan a guide update only when a family's purpose, protected risk, apparatus, trigger, limitation or reconsideration condition changes.

(with Start's sentence: "Read the project's testing guide for its sizes, budgets and limits, and apply them to every test you add or change.")

Proposed:
> **The testing guide.** Read the project's testing guide for its sizes, budgets, limits and per-test criteria, and apply them to every test you add or change. Consult it with the executable inventory, prefer an existing family that faithfully covers the risk, and reject a redundant case justified only by family membership. Plan a guide update only when the project's level or a declared size, lane, budget or limit changes, or a family's purpose, protected risk, apparatus, trigger, limitation or reconsideration condition.

**W7 · C1, change.write.** Shorter; the guide sentence moves to the step that drafts documents (P11).

Current (`write-plan`):
> - **Tests.** Write tasks.md's `## Tests` section in the form of the Tests section of `.openspec-kit/templates/change/tasks.md`, applying rule `verification.testing-standard` at the level the project's testing guide states. A plan that sets the project's level, or changes what its testing guide declares, writes the guide in the form of `.openspec-kit/templates/project/testing-guide.md`.

Proposed (`write-plan`):
> - **Tests.** Write tasks.md's `## Tests` section as `.openspec-kit/templates/change/tasks.md` gives it, applying rule `verification.testing-standard` at the project's level.

Proposed (`plan-documentation`, a new item after "The canonical owner first"):
> - **The testing guide.** When the plan sets the project's level or changes what its testing guide declares, draft the guide in the form of `.openspec-kit/templates/project/testing-guide.md`.

**W8 · Testing-guide template, the header comment.** Who writes the guide is C1's statement (P11).

Current:
> <!-- The shape of a project's testing guide under rule `verification.testing-standard` (change testing-standard, 2026-12-03). Written by change.write when a plan sets the project's level or changes what the guide declares. Replace each instruction line with the project's own content and numbers, measured on the machine it names; keep the sections of the project's level and the levels below it, and leave out the rest. Where the project's runner or a check enforces an item, name it. -->

Proposed:
> <!-- The shape of a project's testing guide under rule `verification.testing-standard` (change testing-standard, 2026-12-03). Replace each instruction line with the project's own content and numbers, measured on the machine it names. Keep the sections of the project's level and of the levels below it, and leave out the rest. Where the project's runner or a check enforces an item, name it. -->

**W9 · Testing-guide template, "Time classes".** The clause repeats the rule's "Growing".

Current:
> - **Time classes.** <Short, moderate and long, as this project measures them; long tests run only in the slow lane.>

Proposed:
> - **Time classes.** <Short, moderate and long, as this project measures them.>

**W10 · Testing-guide template, "Limits list" (only if P9 is accepted).** The merge-base check moves to the level whose rule it enforces.

Current (Every level):
> - **Limits list.** <The checked-in list of each test or file allowed over a default, with its measured limit and the reason, including each long test the owner allowed; the check that compares it with the merge base.>

Proposed (Every level):
> - **Limits list.** <The checked-in list of each test or file allowed over a default, with its measured limit and the reason, including each long test the owner allowed.>

Proposed (Growing, a new item after "Time classes"):
> - **Limits check.** <The check that compares the limits list with the merge base.>

**W11 · Testing-guide template, "Quarantine".** The follow-up is the kit's record (P10).

Current:
> - **Quarantine.** <How a flaky test is skipped, and where the follow-up that names it is kept.>

Proposed:
> - **Quarantine.** <How this project's runner skips a flaky test.>

**W12 · Testing-guide template, "Cost review", and "Level".** The review's content is C7's (P12); Start has no decision behind it.

Current:
> - **Cost review.** <The threshold above which the delivery review records a test's cost and why no cheaper test proves its claim.>

Proposed:
> - **Cost review.** <The threshold above which the delivery review does a cost review of a test.>

Current:
> <Start, Growing or Large; the owner's decision that set it, with the change and the measurement it rests on.>

Proposed:
> <Start, Growing or Large. Above Start: the owner's decision that set it, with the change and the measurement it rests on.>

**W13 · C3, review.planning `plan-faithful` (k).** Checks against the rule, as design decision 5 says; nothing is committed at plan review, so the second finding is about task order; the third finding had two conditions in one clause. The last sentence depends on D1; the proposed text is for the option I recommend there.

Current:
> (k) Apply the project's per-test criteria to every test the plan adds or changes, and check the plan's Tests section against the design's claims and the project's level. Each of these is a finding, corrected through `change.write`: a claim with no test and no reason; a claim test not committed before the code it guards; a large test the section does not name with why no smaller test proves its claim. Show the owner the decisions the section asks of them.

Proposed:
> (k) Apply the project's per-test criteria to every test the plan adds or changes, and check the plan's Tests section against the design's claims and rule `verification.testing-standard` at the project's level. Each of these is a finding, corrected through `change.write`: a claim with neither a test nor a reason; a claim test whose task does not come before the task that changes the code it guards; a large test the section does not name, or names without why no smaller test proves its claim. A decision the section asks of the owner that the approved design does not hold is an open line reaching the meaning.

**W14 · T1, the plan template's Tests section.** P1 (the comment), P14 (a claim with a reason and no test; one list of the owner's decisions).

Current:
> <!-- Rule verification.testing-standard, at the level the project's testing guide states. Plan readiness refuses a plan without this section, or with it empty. -->
>
> - **Claim tests**: <each test that guards a claim of the design: the claim, the test's size (and why, when it is not small), and the task that commits it, before the task that changes the code it guards; for a bug fix, the test that fails on the old code>
> - **Large tests**: <each large test, as `Large test: <path>` with why no smaller test proves its claim; or none>
> - **For the owner's decision**: <a long test, a raised limit or budget, tests moved between lanes, a quarantined test to delete, a change of level, each with its measurement; or none>

Proposed:
> <!-- Rule `verification.testing-standard`, at the project's level. -->
>
> - **Claim tests**: <each claim of the design a test guards: the claim, the test and its size (and why, when it is not small), and the task that commits it, which comes before the task that changes the code it guards; for a bug fix, the test that fails on the old code; for a claim with no test, the reason>
> - **Large tests**: <each large test, as `Large test: <path>` with why no smaller test proves its claim; or none>
> - **For the owner's decision**: <each decision the rule keeps for the owner ("What the owner decides"), with its measurement; or none>

**W15 · C4 and C5, the executor lines.** "Only as a plan correction says" was hard to parse. If P4 is accepted the claim-test clause goes instead.

Current (C4; C5 the same up to the last sentence):
> … and apply it; add no large test the plan's Tests section does not name, and change a claim test after the task that committed it only as a plan correction says. Quarantine a flaky test by skipping it and adding a follow-up that names it.

Proposed, keeping the clause:
> … and apply it; add no large test the plan's Tests section does not name, and change a claim test after its task only when a plan correction changes it. Quarantine a flaky test by skipping it and adding a follow-up that names it.

Proposed, with P4:
> … and apply it; add no large test the plan's Tests section does not name. Quarantine a flaky test by skipping it and adding a follow-up that names it.

(C5 ends "… by skipping it and naming it in your return as a follow-up." in both.)

**W16 · C7, review.delivery `review-delivery` (k).** Five sentences in one item, and "From the level Growing" could be read as governing only the first record. Two findings as a list, as C3 has them; the two records as their own item. "Flagged as slow" had no flagger; the rule's word is "reported". The last sentence is kept, pending D4. If a new lettered item is unwelcome, the second block can stay in (k) as written.

Current:
> (k) Apply the project's per-test criteria to every added or changed test. A large test the delivery adds that the plan's Tests section does not name, or a claim test changed after the task that committed it with no plan correction, is a finding, and `review.dispose` routes it to `change.execute`. From the level Growing, record the changed lines no test runs, a signal and not a finding by itself, or that the project does not yet measure them; and record the cost review of the tests the delivery added or flagged as slow, by the threshold the project's testing guide sets: what each costs and why no cheaper test proves its claim. A missing cost review is a finding.

Proposed:
> (k) Apply the project's per-test criteria to every added or changed test. Each of these is a finding, and `review.dispose` routes it to `change.execute`: a large test the delivery adds that the plan's Tests section does not name; a claim test changed after the task that committed it with no plan correction.
> (l) From the level Growing, record two things. The changed lines no test runs, or that the project does not yet measure them: a signal, and not a finding by itself. The cost review of each test the delivery added, or that a run reported as slow, by the threshold the project's testing guide sets: what the test costs and why no cheaper test proves its claim. A missing cost review is a finding.

**W17 · tasks.md, the sentence on `Applies`** (P16).

Current:
> the merged rule stays `Applies: pasted`, because writing, judging and executing tests is the ordinary work of the five actions that cite it

Proposed:
> the merged rule stays `Applies: pasted`, because writing and judging tests is the ordinary work of the three actions whose steps cite it; the two executor cards print it with a line, as they did the old rule

C2, C6 and C8 I would not reword.

## Decisions you did not make

**D1 · Where the owner makes the decisions of "What the owner decides" (O1).** Three options. (a) They are part of the meaning: the design names each one, the owner approves it at change.propose, and the plan's Tests section cites it; one found while writing the plan leaves through change.write's `meaning-still-holds`, and one found at plan review is an open line reaching the meaning (W13 is written for this). It needs no new stop, and matches the accepted spec's "owner-approved planning decision"; its cost is that the design must foresee long tests and raised limits, which decision 2 argued cannot always be known before the plan. (b) A new stop at review.planning, which contradicts `execute-now-or-hold`'s "No question" and changes that card's meaning. (c) The blocked route each time, which is what the framework does today if nothing changes, at the price of a blocker entry per decision. I recommend (a). It reverses part of the meaning correction after ledger entry 3 ("the tests are named in the plan … the owner decides only what carries cost or risk" stays true; only where the owner is asked moves), so it is the owner's to approve.

**D2 · Whether a claim needs a test by default (O2).** If `verification.by-risk` governs, C3's first finding should read "a claim the plan proves by no test and no other method". If the standard means to tighten it, the rule should say so in its own words, since the two rules are pasted side by side. Also whether "the design's claims" needs a definition (for instance: the behaviours the design's decisions promise, as the spec delta states them).

**D3 · Changing two kept paragraphs.** "Cheap checks stay light" (O3) and "The testing guide" (O4, W6) are kept word for word by decision 1. Both now conflict with new text. Reword them, scope them, or accept the conflict and record why.

**D4 · "A missing cost review is a finding" (P12).** Remove it, or say who finds it.

**D5 · The claim-test clause on the executor cards (P4).** One home (the rule) or a deliberate second on the two cards where the temptation arises. The placement model allows one added sentence for a boundary that must hold even if the rule is not fetched; it is the planner's judgment whether that sentence is the large-test boundary, the claim-test boundary, or both joined as now.

**D6 · The four rule sentences of P5.** Remove as held by the template, or keep as policy the template only gives shape to. I lean to removing three and deciding "Left out" under D7.

**D7 · "Left out".** The proposal's outline, which the owner approved, lists "what the standard leaves out" as a part of the rule. By the placement test it is removable. Owner's call.

**D8 · Defining "slow lane", "everyday run", "limit" and "budget" in the rule (P7).** Adds text and weight; without it the rule leans on a template the executor does not see. Note also that this change's own plan treats card-weight limits as "a limit" the owner raises; whether the kit's check limits fall under the rule's word is undecided.

**D9 · Policy that lives in the testing-guide template (P8).** Twice-the-budget timeouts, the lowest supported runtime, the slow lane before each release, and the three size definitions. Move to the rule (the owner's principle, more weight) or leave in the template (lighter cards, policy outside the rule).

**D10 · A template item for changed lines (P12).** For example, under Growing: "Changed lines. <How the delivery review sees the changed lines no test runs, or "not measured".>" It is new shape, so I did not add it.

**D11 · The exact line `Large test: <path>` (P14).** Keep it only if the later command of C8's mark will read it; then the design should say that the line is a contract.

**D12 · "Per-test criteria" (O4).** Keep the term (rule and a template item) or retire it (reword C3 and C7).

**D13 · Which level holds "limits only go down" (O5), the reference machine (O7) and lock waits (O6).** The accepted spec applies all three to every project; the rule puts them at Growing, Large and Large. Either the spec delta moves, or the sentences do.

**D14 · Who runs a large or long test the change adds, and what the executor records (O8).** And whether "agents never run the slow lane" holds from Start, where large tests already run only there.

**D15 · The bounds of quarantine (O9).** Whether an executor may skip a flaky claim test or a test that is a task's proof (I would make that a blocked task), and whether "fixed" is limited to tests the task touches.

**D16 · What "long" means (O10).** Over its size's budget, or in the project's long time class.

**D17 · The grace period's scope and level (O11).**

**D18 · A change with only executor unit tests.** T1's one-line form applies "when the change adds and changes no test". A plan that names no claim test but expects unit tests fits neither that line nor the bullets cleanly. One more clause in the template would settle it ("or names no claim test, large test or owner decision"); it shifts when "None" is allowed, so I left it.
