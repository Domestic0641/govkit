## Context

Sequence item 1 ("Testing standard and ladder", sequence version 3) of idea coding-and-testing-standards. Its dependency is met: action-framework's "Fewer mechanical steps" (item 9) is delivered. It runs alongside action-framework item 10, change `decision-point-tests`; the owner approved this in action-framework sequence version 13 ("We can start the testing standard as we continue with item 10").

Sources, read in full for this proposal:

- **dagster-etl at HEAD `1568dee6d`:**
  - `docs/testing.md`;
  - `.agents/rules/testing.md`, with its builder's guide, test sizes and limits, and per-test criteria;
  - the acceptance ladder in `docs/development-workflow.md`;
  - the Tests by category and Test obligations rules in `openspec/config.yaml`;
  - `roadmaps/test-suite-standards/` (roadmap, evidence E1 to E7, the kit improvements K1 to K11).
- **The idea's research:** all 16 entries in `ideas/coding-and-testing-standards/research.md`, including the round 2 synthesis.
- **The kit:**
  - spec `test-suite-contract` and spec `repository-test-limits`;
  - the `evidence.*` and `verification.*` rules;
  - the testing lines on the cards;
  - the integration check (600 s ceiling; lock waits do not count);
  - the large-test review at completion;
  - this repository's `docs/testing.md`;
  - the old standard at tag `v1-final`.

What the kit lacks today:

- It has no testing standard. It removed `.openspec-kit/standards/testing-and-evidence.md` at the cutover, and dagster-etl still links to it.
- `framework.md` has no rule on flaky tests, slow lanes, suite budgets, processor time, hermetic tests, host locks or the only-down rule.
- The test-suite contract is written only in this repository's own `docs/testing.md`.

## Goals / Non-Goals

**Goals:**

- Each part of the standard in the place the kit's placement model gives it (decision 9), so the shared rule holds only framing and judgment that a person can read as policy and an agent can follow.
- The rule has three adoption levels. Each has entry criteria and a reason, built from dagster-etl's proven practice and checked against the research.
- A small project meets Start with no new tooling.
- dagster-etl's current setup maps onto Large.
- Planning and review check new work against the rule: one code check at plan readiness, the plan template's Tests section, and card lines for the rest.

**Non-goals:**

- Whole-project coverage targets.
- Mandated test-driven development.
- Mutation testing and contract testing.
- A test-shape ratio or scope label. The owner dropped the "plain scope label" from the item's scope, and the cheapest-level rule replaces it.
- Shipped tooling, such as dagster-etl's isolation plugin.
- Changes to dagster-etl. Its links get a follow-up in its own repository.
- The kit's own checks: those were item 2, and their redesign is item 4.
- Spec `repository-test-limits` and this repository's interim test-run budget. These are session guardrails, not the suite contract, and they stay as they are.
- dagster-etl's kit improvements K9 (correction review baseline) and K10 (ignored files at practice archive). They are not about testing. This change checks whether the current kit covers them and notes any gap as a follow-up.

## Decisions

1. **One rule for test judgment, three levels.** The rule `verification.testing-standard` goes in `framework.md` and absorbs `verification.proportionate-tests`: both reach the same five steps (plan writing, plan review, delivery review and the two executors), so two rules would split one judgment between two homes. The existing rule's first paragraph, the owner's wording, is kept as written; its paragraphs on text assertions, broad runs, the testing guide, fixtures, the named claim and cleanup are kept or merged; its "Large tests" paragraph is replaced (below). The rule holds only framing and judgment, written as the other rules are (a summary, then bold-titled paragraphs), with no source tags and no mechanics: what a command enforces, the shape of a record and the steps of one action live elsewhere (decision 9). Where each practice came from is in the rule's Kit source and this change's trace.
   - **What the owner decides.** The owner does not approve ordinary tests, as they do not approve code: planning and review check them. Only the owner decides to:
     - allow a test over its time budget (a long test), which is an entry in the project's limits list;
     - raise a limit or budget;
     - move tests between lanes;
     - delete a quarantined test;
     - set or change the project's level.
   - **Large tests are judged, not approved.** A large test (network, real services, a whole system end to end) is justified only when no smaller test proves its claim; it runs only in the slow lane, so it does not slow the everyday run, and its outside effects must already be inside the change's approved effect envelope. The plan names it, and plan and delivery review check it against these criteria. This replaces the owner decision on large tests that change `carry-v1-changes` adopted (its decision D3); the owner's words are in Owner answers.
   - **Levels.** Every project with tests starts at Start, and moves up only when the next level's entry condition is met and measured, as the owner's decision. The rule gives each level's entry condition, its reason and the judgment it adds; the testing-guide template lists what a project declares at each level.
     - **Start** (every project with tests). Why: drift comes from many reasonable decisions with no number attached, and these habits cost almost nothing. Judgment: each test proves one behaviour through the code's outside interface, at the cheapest level that proves it, small by default (a costlier test says why), passing from a clean checkout and cleaning up after itself; a bug fix is proven by a test that fails on the old code; there is one kind of test, and two moments it is written: the plan names the tests that prove the change does what it promises, committed before the code and changed after only by a plan correction; the executor then adds a test for each behaviour its code adds that no planned or existing test checks, and lists any it leaves untested with the reason; a flaky test is fixed or quarantined, never rerun until it passes; timeouts catch hangs only, and a slow test or run is reported, never failed; the project keeps a time target for its everyday run.
     - **Growing.** Enter when the everyday run is over its time target, several agents share one host, or a release depends on test results. Why: one run becomes several per change, and on a shared host each run slows the others. Judgment: long tests, like large ones, run only in the slow lane, which agents never run, and a failed slow run becomes a follow-up; limits only go down, and moving tests between lanes checks every limit they fall under; selection by changed path is relied on only once a sample of real changes shows it runs a test for every changed path; lane time is watched as a trend.
     - **Large.** Enter when lane time or selection keeps slipping despite Growing, or timings vary too much between hosts to judge. Why: wall time on one host is too noisy, and a tightened check catches changes already under way. Judgment: a budget blocks only for a suite the change selects and only once its measured noise is under half its headroom, and time waiting for a shared lock never counts; lane timings are judged on a named reference machine; a check that tightens states its effect and gives changes already under way a grace period.
   - **Left out:** a whole-project coverage target, a required test-first method, a test-shape ratio, mutation testing, a list of every test before the code exists, a test or a mapping for every line of code.
   - Rejected: a fourth level; two rules for tests; the shape of the testing guide as a list inside the rule (it is the shape of a document, so a template); source tags in the rule; pasting the standard onto cards.

2. **Combine dagster-etl with the research.**
   - **Test-first:** research shows only a small quality gain and no productivity gain, and dagster-etl never used test-driven development. So the rule does not require tests first. It keeps the well-supported part: a fix's test fails on the old code first.
   - **Who writes a test:** agents succeed 94.3% of the time with independent tests, against 69.8% with their own. So the tests that prove the change works are named in the plan and committed before the code. The planner, not the coding step, owns what the change must prove. This practice comes from the research and is not yet proven in a hosted project; the rule says so.
   - **What can be known in advance:** what the change must prove is known when the plan is written, so those tests can be named then; the rest of the code's behaviour (its helpers, its error paths) depends on how the code is decomposed, which is decided while writing it, so the executor tests it then. dagster-etl's Test obligations section lists every test in the design, before the plan; the owner judged that the wrong time and the wrong approver (owner turn after change ledger entry 3). So the tests are named in the plan, which plan review checks, and the owner decides only what carries cost or risk.
   - **Small tests:** one behaviour per test through the outside interface, small by default. Tests tied to inner structure break on every reorganisation. What makes most tests small is code shaped for it (decisions in plain functions, I/O in a thin outer layer); that is the code design standard (sequence item 3) and the kept follow-up `2026-12-01-kit-io-seams-and-checker-split` (item 4), not this rule.
   - **When the executor adds a test** (owner feedback, change ledger entries 18 and 19, option C): for each behaviour its code adds (anything a caller could notice: a result, a refusal, an error path, a side effect), the executor asks "if I broke this, would a test fail?". If a planned or existing test would fail, it adds nothing; if none would, it adds a test. Code with no behaviour of its own (wiring, plain data, logging, generated code) needs no test of its own. A test that runs the code but would not fail if it broke does not count. The executor records only the exceptions: new behaviour left untested, with the reason. Rejected: the draft's split into "claim tests" and "unit tests", two kinds where there is one; a test or a per-task mapping for every line, which conflicts with "tests earn their cost"; Google, for one, enforces no coverage threshold.
   - **Coverage:** weak as a target, useful per change. Agents leave gaps: in a study of 4,882 agent pull requests in Python, 64.8% changed lines that no test executed, and error handling is the least tested. So the executor's duty above is per change, and delivery review checks its exceptions list; from Growing, the changed lines no test runs are shown as a signal.
   - **Shape:** no ratio is justified, so the rule uses the cheapest-level practice.
   - **Lessons from dagster-etl:**
     - prove selection first: its first per-file selection was replaced within four days, and 81 of 212 sampled commits changed paths that ran no test;
     - check every limit when tests move: the nightly release group timed out at its 600 s group limit (E1);
     - watch lane time: it went from 541 s to about 304 s, then drifted back to 350 to 440 s.

3. **Pragmatic time limits.** Limits must not block everyday changes. Timeouts catch hangs only, and budget overruns are reported, not failed. Processor-time budgets start as report-only and block only as Large practice 1 says. Lock waits never count. This repository's integration check already excludes lock waits and keeps its 600 s ceiling unchanged.

4. **Enforcement.** One home for each statement.
   - **Kit code that exists:** the integration check's ceiling, unchanged.
   - **Kit code that is new:** plan readiness (`.openspec-kit/bin/lib/readiness.mjs`) refuses a plan whose `tasks.md` has no `## Tests` section with text. "None" with a reason passes. The plan is written at change.write, after approval, so any change, including one already under way, can add the section. Rejected: the section in the design (written before the code's decomposition is known, and approved by the owner); a second code check for the cost review.
   - **Card text that a command could hold:** the completion step's check for an added large test the plan does not name. It stays card text and is marked as a later command (placement model, "Marked mechanics"); its wording changes from an allowed test to a named one.
   - **Records:** the plan's Tests section (plan template); the project's testing guide (testing-guide template); the cost review in the delivery review entry; an owner decision for each raise; a follow-up for each quarantined test; the slow-lane record; grace periods in the design.
   - **The project's runner:** sizes, timeouts, budgets, the limits list and selection, as its guide declares them. dagster-etl's `release-test-costs --check` is the worked example.

5. **Cards.** Short lines on the steps that do the work; none restates the rule or a template:
   - change.write: write the Tests section from the plan template, applying the rule at the project's level;
   - review.planning: check the Tests section against the design's claims and the rule (its existing large-test line now checks the large-test criteria);
   - change.execute and execute.worker: a planned test is not edited after the task that committed it, except by a plan correction; before a task is done, each new behaviour is checked by a test, or listed as untested with the reason; a flaky test is quarantined by skipping it and adding a follow-up that names it; their existing large-test line now says "named", not "allowed";
   - review.delivery, which alone does these: the cost review of the tests the delivery added or flagged as slow, by the threshold the project's guide sets; new behaviour left untested without a sound reason, a finding, with the changed lines no test runs as a signal from Growing; a planned test edited after its task, a finding.

   Card weight limits are raised only as far as a measurement shows. Trimming the cards is a later follow-up.

6. **The testing-guide template and this repository's guide.** A new template, `.openspec-kit/templates/project/testing-guide.md`, organized by level, is the shape of a project's testing guide: at every level its level, size definitions, lanes, budgets with timeouts of about twice the budget (or a per-size floor), the everyday run's time target on the lowest supported runtime, how a failure is reported, the limits list and how it quarantines a test; from Growing its time classes, map of tests to changed paths, lane-time printing, slow-lane record and cost-review threshold; at Large its processor-time budgets, reference machine and size enforcement. It is installed with the kit's other templates. `docs/testing.md` follows it: it states that this repository is at Growing, with its numbers and how its runner meets each item, and its test-suite contract list is replaced by the template. Its host test lock and slow-lane record rules stay, since spec `test-suite-contract` still requires them.

7. **Wording, review and proof of sources.**
   - The planner drafts the rule, the template sections, the card lines and the placement table in change.write.
   - Fable 5.2 medium then reviews the change in the context of the framework and the placement model, and writes the final wording (Execution direction).
   - The owner approves the exact text before execution starts. A table traces each practice to its source.

8. **Overlap.**
   - **`decision-point-tests`** changes `framework.md` and `docs/testing.md`. change.write reads its draft edits first and keeps clear of its sections. Whichever change merges second takes the other's edits at integration.
   - **`kit-upgrade-and-release-bundle`** declares `framework.md`, `docs/`, `openspec/specs/` and `.openspec-kit/bin/` broadly. Its actual edits to `framework.md`, `docs/testing.md` and `check-framework.mjs` are merged at integration.
   - **Idea action-framework** keeps the card rewrite ("Leaner cards and delegation"), which later takes these card lines once.

9. **Placement.** Every item is placed by the placement model's test (code, template, shared rule, card, removed), with the owner's criteria: a procedure, steps in order, goes on a card; a rule holds only the criteria and framing for a judgment; a judgment made in one action goes on that action's card. Routes: none change.

   | Item | Place | Why |
   |---|---|---|
   | A plan has a Tests section | command: plan readiness | a command refuses it and says what to add |
   | An added large test the plan does not name | card: change.complete (marked for a later command) | no command holds it yet |
   | The Tests section's format, naming a large test | template: plan | the shape of something written |
   | Size definitions, lanes, budgets and timeouts, time target, failure reporting, limits list, quarantine method, and the Growing and Large declarations | template: testing guide | the shape of the project's guide |
   | Purpose, the owner's decisions, choosing a level, each level's entry condition and reason | shared rule | framing that every test-touching action needs |
   | One behaviour, outside interface, cheapest level, small by default, clean checkout, cleanup | shared rule | judgment of plan writing, execution and both reviews |
   | One kind of test: the plan's tests prove the change, the executor tests new behaviour none checks; a fix's failing test | shared rule | judgment of plan writing, execution and both reviews |
   | Flaky tests never rerun to pass; only a hang fails; limits only go down; agents never run the slow lane; proven selection; budget noise; grace period | shared rule | boundaries several actions apply |
   | Write the Tests section | card: change.write | only plan writing does it |
   | Check the Tests section | card: review.planning | only plan review does it |
   | Leave planned tests unedited; test or list new behaviour; quarantine with a follow-up | cards: change.execute, execute.worker | steps only the executors take |
   | Cost review; untested new behaviour, with changed lines as a signal; an edited planned test | card: review.delivery | only delivery review does it |
   | "The kit blocks in two places", "the standard is guidance" | removed (held) | the command, the card and the template hold them |
   | Source tags | removed (held) | the rule's Kit source and this change's trace |
   | "Terms are defined with their practices" | removed (repeats) | each term is defined where it is used |

Specification impact: test-suite-contract

Files and state it may change:

- `.openspec-kit/framework.md`: the rule in place of `verification.proportionate-tests`, the card lines of decision 5, the large-test lines on five cards, and the rule's citations;
- `.openspec-kit/templates/change/tasks.md` and the new `.openspec-kit/templates/project/testing-guide.md`;
- `.openspec-kit/trace/table/rules.md`, `.openspec-kit/trace/table/actions.md` and `.openspec-kit/docs/domain-packs.md`, where they name the old rule;
- `.openspec-kit/trace/table/rules.md` if the rule table lists rules;
- `.openspec-kit/bin/lib/readiness.mjs` and `.openspec-kit/bin/check-actions.mjs`;
- `.openspec-kit/bin/check-limits.json` and `.openspec-kit/docs/card-weight.md`, only if card weight needs it;
- `docs/testing.md`;
- `openspec/specs/test-suite-contract/` through the delta;
- this change's folder.

Documentation result:

- `framework.md` carries the rule; the templates carry the Tests section and the testing guide's shape.
- `docs/testing.md` states this repository's level and numbers under the template.
- A follow-up in dagster-etl's repository asks it to repoint its links on upgrade.

## Tests

The plan names this change's tests. Expected:

- **Tests that prove it works:**
  - in `.openspec-kit/bin/check-actions.mjs`, beside the Execution direction cases for plan readiness: a plan whose `tasks.md` has no `## Tests` section is refused, and an empty one is refused. "None" with a reason passes, and so does a filled section. These are medium tests (temporary repository). They are written in their own task before the readiness code, and shown failing on the current code first.
  - The card lines and the rule are covered by `check-framework.mjs`'s existing card checks and card weight limits; the templates by the kit's template checks.
- **Expected to be flagged:** none. The new groups join an existing checker, and its declared limits must still hold.
- **Selection:** the changed-files run of the checks (`check-all.mjs --changed`) selects check-actions and check-framework.
- **Suite budgets:** no limit is raised, except card weight if measured as needed. That would be an owner decision at plan review.
- **Live check:**
  - one Sonnet 5.5 planner run writes a plan's Tests section from the rule and the plan template, for a small sample change; one reviewer run checks a sample plan's Tests section;
  - capped at $5;
  - run only on the owner's yes at the time, with count, model and cost stated.
- **Cost review at delivery:** the added check time, measured.

## Execution direction

The owner (change ledger entry 8): "Fable shoukd be the reviewer ." then "Yes, we can do a live check and I wonder can we use the change decision point tests apparatus for that?" then "Appprve" (to: no Fable plan review, the second Fable wording pass on changed sentences, plain-session live check of two cases at Sonnet 5.5 medium within $5, a follow-up for decision-point-tests, and the paraphrase of the Fable direction as the owner's words). This session, 2026-12-03.

The owner, after disposition entry 12, approved the placement: "Yeah, and yes. Approve the placement, agree." This session, 2026-12-03.

Owner's words: "Approve ." (this change's origin entry), approving the proposal as presented, including the models below. The owner earlier directed, in this planner session, that Fable 5.2 medium writes and edits the standard's final wording, with its judgment kept to the minimum. The owner confirmed this wording as theirs ("Appprve", change ledger entry 8).

Orchestration:

- **Planning** (change.write): Opus 5.5, in this planner session.
- **Final wording:** fresh sessions on `claude-bridge/claude-fable-5-2` with medium thinking. The first ran at the end of change.write, the second on the sentences the plan review changed (change ledger entry 8).
- **Fable review of the change** (third pass, after the meaning correction of disposition entry 12): one fresh Fable 5.2 medium session at the end of change.write. The owner: "When Fable 5.2 reviews, please make sure that it reviews the change. The proposal in the context of the framework and the rules around where each type of thing belongs so that we get the correct advice".
  - It reads, read-only, the proposal, the design with its placement table, the drafts, `.openspec-kit/docs/placement-model.md`, the framework's rules and the cards the change touches.
  - It returns advice on each placement against the placement model and the owner's criteria (decision 9), any overlaps or conflicts with existing rules, cards and templates, and the final wording of the rule, template sections and card lines. The planner keeps every decision and records each point's disposition.
  - No other Fable use without the owner's approval.
- **Plan review:** isolated, Opus 5.5 medium, for the first plan; corrections are reviewed in context by the planner, after the Fable review of the change.
- **Execution:** Sonnet 5.5 medium.
- **Delivery review:** Opus 5.5 medium.
- **Live check** (task 3.1): two plain sessions started with `osgk session start`, one run each, on Sonnet 5.5 medium, within $5 in total: a planner writing a Tests section and a reviewer checking one. Not decision-point-tests' runner; follow-up `2026-12-03-testing-standard-live-cases` offers the two cases to that change. The owner's yes to run it is asked with the approval of the exact text, before execution.

Executor pair: claude-bridge/claude-sonnet-5-5 medium
Review pair: claude-bridge/claude-opus-5-5 medium

If a named model is unavailable, the work stops and the owner is told. No other model is substituted.

The owner approves the exact text of the rule, the template sections and the card lines after the plan review and before execution starts. Execution does not start by itself.

## Effect envelope

- Editing, building, running the kit's checks and recording, on this VPS, inside the paths above.
- Model sessions through `claude-bridge` for the orchestration above.
- One live check run (Sonnet 5.5, $5 cap), only on the owner's yes at that time.
- Optional: the pre-approved `remote-test` offload to the home laptop's WSL.
- Not included:
  - Windows host actions;
  - publication or release;
  - production or private data;
  - permission changes;
  - deletion outside this change's paths;
  - edits to dagster-etl or any other repository. The dagster-etl follow-up is raised there through the kit's another-repository procedure.

## Risks / Trade-offs

- **The rule could add card weight.** It replaces `verification.proportionate-tests` on the same cards and holds only judgment; the card lines are short, and limits are raised only on measurement. A later trim is a follow-up.
- **The independent-test practice is not yet proven in a hosted project.** The rule says so, and the live check and later use will show its cost.
- **Projects may treat Start as a checklist with no benefit.** Each level states its reason and entry criteria, and nothing above Start applies without a measured trigger.
- **The plan readiness check adds a section to every plan.** "None" with a reason keeps it cheap for changes that touch no tests. The planner may name tests that turn out wrong once the code exists; a planned test changes only through a plan correction, so what the change must prove stays the planner's.
- **The executor's tests are not seen before delivery.** Delivery review checks them against the per-test criteria and the time limits, and checks the list of untested behaviour; small-by-default and one behaviour per test keep them cheap.
- **The executor may over-test or under-test.** "Would a test fail if I broke this?" is a judgment. Under-testing is caught by the exceptions list and, from Growing, the changed-lines signal; over-testing by the cost review. Nothing asks for a per-line mapping.
- **Edits overlap two active changes.** They are merged at integration, and change.write reads their drafts first.
- **The item's text says "four-rung ladder" and "plain scope label".** The approved meaning has three levels and no scope label. The plan review checks that the change still fits its item.

## Owner answers

approval: answered: "Approve ."
name `testing-standard`, rule `verification.testing-standard`: answered: "Approve ."
three levels with criteria, and the trimmed scope: answered: "Approve ."
drop the plain scope label from the item's scope: answered: "Approve ."
note a follow-up in dagster-etl's repository (repoint links on upgrade, retire its "Ahead of the Kit until K11" list): answered: "Approve ."
follow-up `2026-12-02-standards-after-live-test-method` dropped: answered: "Approve ."
follow-up `2026-12-01-inner-loop-check-runs` taken in as evidence: answered: "Approve ."
follow-ups `2026-12-01-check-execute-over-time-limit`, `2026-12-02-completion-check-too-long`, `2026-12-01-item4-first-target-kit-checks`, `2026-12-01-kit-io-seams-and-checker-split` kept for item 4: answered: "Approve ."
meaning correction after disposition entry 3 (change ledger): no Test obligations section in the design; the plan's `tasks.md` has a Tests section naming the claim tests and what needs the owner's decision, checked at plan readiness; unit tests are the executor's, small by default and through the outside interface; the owner approves only large tests, limit raises, lane moves, deleting quarantined tests and the level; this replaces the two corrections of entry 3 (a change.propose hook and a grace period): answered: "Appprve"
meaning correction after disposition entry 12 (change ledger): every item placed by the placement model (decision 9); one rule `verification.testing-standard` absorbing `verification.proportionate-tests`; policy and judgment only in the rule, with no sources and no mechanics; the Tests section's format in the plan template; a new testing-guide template organized by level; card lines for single-action steps; a long test, not a large test, needs the owner's decision, and a large test is judged against criteria: answered: "Yeah, and yes. Approve the placement, agree."
meaning correction after disposition entry 19 (change ledger): one kind of test, no "claim tests" and "unit tests"; the plan names the tests that prove the change works, written before the code and changed only by a plan correction; the executor adds a test for each new behaviour no planned or existing test would catch if broken, adds none where one would, and lists any left untested with the reason; delivery review checks that list; option C, with wording that makes plain when the executor adds a test: answered: "Ok just clarify when the executor adds tests bs the plan . I approve c"
Fable 5.2 medium reviews the change in the context of the framework and the placement model, and writes the final wording: answered: "When Fable 5.2 reviews, please make sure that it reviews the change. The proposal in the context of the framework and the rules around where each type of thing belongs so that we get the correct advice"

## Self-check

Checked against what-solution's list:

- (a) The solution is built from dagster-etl's rules and evidence and from all 16 research entries, which were read in full.
- (b) Simpler options were considered and rejected: a documentation-only edit, pasting the standard onto cards, and a new installed document. The scope was cut from 17 clauses, two code checks, five hooks and two live checks to 17 practices across three levels, one code check, three hooks and one live check. No work from items 3 or 4 is absorbed.
- (c) The overlaps are named: two active changes and idea action-framework.
- (d) The intent's measures are reached: a small project meets Start with no tooling, and dagster-etl maps onto Large.
- (e) The proof is tied to the rule.
- (f) It is one change.
- (g) The envelope is complete. The live check, the model sessions and the other repository are named.
- (h) The proposal and design are written for an owner who does not know the kit.

After the meaning correction (disposition entry 3): rechecked (b), (d) and (e). The correction removes a design section, a fourth hook and a grace period, and adds no work; both lines of entry 3 are overtaken by it. The spec delta's requirement "Every plan has a Test obligations section" is rewritten to the plan's Tests section at change.write, which owns the specs.

After the meaning correction (disposition entry 12): rechecked (a) to (h). The earlier rejection of "a new installed document" meant a second guidance document; the template is the shape of the project's own guide, not guidance. (b): the result is smaller than the approved one in the rule (about a third of the draft, no numbered practice lists) and adds one template file, kept because the testing guide's shape is a document's shape and has no other home; merging the two test rules removes a second home. (c): the overlaps with decision-point-tests and kit-upgrade-and-release-bundle now also cover the templates folder. (d): the levels still say which practices apply and why, split between the rule (entry condition, reason, judgment) and the template (what a project declares). (h): the placement table is in decision 9. The decision on large tests reverses change carry-v1-changes' decision D3, on the owner's words. The non-goal "no new installed file" in the proposal's Impact no longer holds for the template.

After the meaning correction (disposition entry 19): rechecked (a), (b), (d), (e) and (h). (a): the per-change duty rests on the research already cited (independent tests; 64.8% of agent pull requests with unexecuted changed lines; error handling least tested). (b): one kind of test is smaller than two named kinds; the executor's duty adds one card line on each executor card and one on delivery review, and no record beyond the exceptions list; the stricter option B (every line, with a per-task mapping) was rejected for cost. (d) and (e) unchanged. (h): the test the executor applies is written as one question, "if I broke this, would a test fail?". Not yet settled: where the exceptions list is written (the task's evidence entry is the likely home), settled in change.write by the placement test.

Differences from the item text, approved at the stop:

- three levels instead of four rungs;
- no plain scope label;
- the per-language adapter becomes a section of the project's own guide.

Uncertain:

- whether card weight needs raising;
- where exactly the rule sits among the `verification.*` rules, and whether its Applies stays `pasted` (settled in change.write);
- whether the kit's template checks need to know the new template folder (settled in change.write);
- the exact owner words of the earlier Fable direction, which predate this session's records and are paraphrased in the Execution direction section.
