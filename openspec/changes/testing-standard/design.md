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

- One kit rule that a person can read as policy and an agent can follow as guidance.
- The rule has three adoption levels. Each has entry criteria and a reason, built from dagster-etl's proven practice and checked against the research.
- A small project meets Start with no new tooling.
- dagster-etl's current setup maps onto Large.
- Planning and review check new work against the rule: one code check at plan readiness, and card hooks for the rest.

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

1. **One rule, two parts, three levels.** The rule `verification.testing-standard` goes in `framework.md`, and is the one home for the standard.
   - **Part 1, policy:** the kit fixes which rules, limits and records exist. Each project sets and measures its own numbers on a named machine, and states them in its own testing guide. The owner does not approve ordinary tests, as they do not approve code; planning and review check them. Only the owner decides to:
     - allow a large test (the existing `Allowed large test: <path>` line);
     - raise a limit or budget;
     - move tests between lanes;
     - delete a quarantined test;
     - set or change the project's level.
   - **Part 2, guidance, in three levels:**
     - **Start** (every project with tests). Why: dagster-etl's drift came from many reasonable local decisions with no number attached, and these habits cost almost nothing. Practices:
       1. Each test proves one behaviour, at the cheapest level that proves it: pure function, in-process, subprocess, temporary repository, real tool. It tests through the code's outside interface, not its inner structure, so that reorganising the code does not break it.
       2. Each test has a size by what it touches (small, medium, large), small by default: a medium or large test says why no cheaper test proves its claim. Each test is hermetic: it passes from a clean checkout.
       3. A bug fix comes with a test that fails on the old code. The tests that guard the design's claims (claim tests) are named in the plan and committed in their own task before the code. Unit tests follow how the code is broken into pieces, which is decided while writing it, so the executor writes them with the code.
       4. Every plan has a Tests section in `tasks.md`: the claim tests with their sizes, and anything that needs the owner's decision (a large test, a limit raise), or "None" with a reason.
       5. Timeouts only catch hangs: about twice the expected time, with a floor for each size. A slow test is reported, never failed.
       6. Flaky tests are fixed, or quarantined with a follow-up. They are never rerun until they pass, and deleted only with the owner's approval.
       7. The project writes down a time target for its everyday test run.
     - **Growing.** Enter when any of these is true: the everyday run passes its time target; several agents share one host; a release depends on test results. Why: this is where dagster-etl lost control, with one run becoming three to six per change on a shared host. Practices:
       1. Each test has a time class (short, moderate, long). Long tests run only in a scheduled slow lane, which keeps a record. Agents never run it, and a failed night becomes a follow-up.
       2. Tests by category: the project says what each kind of changed path must prove, and an unmapped path runs its whole category. Selection is proven on a sample of real changes before it is relied on.
       3. Review shows changed lines that no test runs, as a signal, never a gate.
       4. Limits only go down. A raise needs an owner decision and a measurement. Moving tests between lanes checks every limit they fall under.
       5. Lane time is printed on every run and watched as a trend.
       6. Delivery review records a cost review of the flagged slow tests.
     - **Large.** Enter when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. Why: at this size, wall time on one host is too noisy, and a tightened check can catch changes already under way. Practices:
       1. Suite budgets in processor seconds. They block only for suites the change selects, and only once their noise is shown to be under half the headroom. Lock waits never count.
       2. A named reference machine for lane timings.
       3. The runner enforces sizes mechanically.
       4. A check that tightens states its effect and gives changes already under way a grace period.
   - Each practice names its source: dagster-etl (its rules, its evidence E1 to E7, kit improvements K1, K5 and K8) or a research report.
   - Rejected: a fourth level; a separate per-language adapter clause; a new installed document; pasting the standard onto cards; editing only the documentation.

2. **Combine dagster-etl with the research.**
   - **Test-first:** research shows only a small quality gain and no productivity gain, and dagster-etl never used test-driven development. So the rule does not require tests first. It keeps the well-supported part: a fix's test fails on the old code first.
   - **Who writes a test:** agents succeed 94.3% of the time with independent tests, against 69.8% with their own. So the claim tests are named in the plan and committed before the code. The planner, not the coding step, owns the claim. This practice comes from the research and is not yet proven in a hosted project; the rule says so.
   - **What can be known in advance:** the claims are known when the plan is written, so their tests can be named then; unit tests depend on how the code is decomposed, which is decided while writing it. dagster-etl's Test obligations section lists every test in the design, before the plan; the owner judged that the wrong time and the wrong approver (owner turn after change ledger entry 3). So the tests are named in the plan, which plan review checks, and the owner decides only what carries cost or risk.
   - **Small tests:** one behaviour per test through the outside interface, small by default. Tests tied to inner structure break on every reorganisation. What makes most tests small is code shaped for it (decisions in plain functions, I/O in a thin outer layer); that is the code design standard (sequence item 3) and the kept follow-up `2026-12-01-kit-io-seams-and-checker-split` (item 4), not this rule.
   - **Coverage:** weak as a target, useful per change. Changed lines that no test runs are shown in review from Growing. In a study of 4,882 agent pull requests in Python, 64.8% changed lines that no test executed.
   - **Shape:** no ratio is justified, so the rule uses the cheapest-level practice.
   - **Lessons from dagster-etl:**
     - prove selection first: its first per-file selection was replaced within four days, and 81 of 212 sampled commits changed paths that ran no test;
     - check every limit when tests move: the nightly release group timed out at its 600 s group limit (E1);
     - watch lane time: it went from 541 s to about 304 s, then drifted back to 350 to 440 s.

3. **Pragmatic time limits.** Limits must not block everyday changes. Timeouts catch hangs only, and budget overruns are reported, not failed. Processor-time budgets start as report-only and block only as Large practice 1 says. Lock waits never count. This repository's integration check already excludes lock waits and keeps its 600 s ceiling unchanged.

4. **Enforcement.** One home for each statement.
   - **Kit code that exists:** the integration check's ceiling, and the large-test review at completion. Both are unchanged.
   - **Kit code that is new:** plan readiness (`.openspec-kit/bin/lib/readiness.mjs`) refuses a plan whose `tasks.md` has no `## Tests` section with text. "None" with a reason passes. The plan is written at change.write, after approval, so any change, including one already under way, can add the section; no change.propose hook and no grace period are needed. Rejected: the section in the design (written before the code's decomposition is known, and approved by the owner); a second code check for the cost review, which goes on the review.delivery card instead.
   - **Records:**
     - the plan's Tests section;
     - the cost review in the delivery review;
     - an owner decision for each raise;
     - a follow-up for each quarantined test;
     - the slow-lane record;
     - grace periods in the design.
   - **The project's runner:** sizes, timeouts, budgets, the limits list and selection. dagster-etl's `release-test-costs --check` is the worked example.

5. **Card hooks.** Two to four lines each, on three cards. Each hook points to the rule and says what that step checks:
   - change.write: the Tests section, naming each claim test, its size and its task before the code, and anything for the owner;
   - review.planning: the Tests section and the tests against the level;
   - review.delivery: the changed-line signal and the cost review.

   Execution follows the plan's tasks and gets no hook. Card weight limits are raised only as far as a measurement shows the hooks need. Trimming the cards is a later follow-up.

6. **This repository's guide.** `docs/testing.md` states that this repository is at Growing, with its numbers, and how its runner meets each practice. Its test-suite contract section is replaced by a pointer to the rule plus the repository's own numbers. Its host test lock and slow-lane record rules stay, since spec `test-suite-contract` still requires them.

7. **Wording, and proof of its sources.**
   - The planner drafts the rule and hooks in change.write.
   - Fable 5.2 medium writes their final wording, working from the draft, a brief, and a list of every rule, card line and spec passage the text touches, all read-only. It returns the wording and any overlaps or conflicts it finds, and makes no design decisions.
   - The plan review is isolated.
   - The owner approves the exact text before execution starts. A table traces each practice to its source.

8. **Overlap.**
   - **`decision-point-tests`** changes `framework.md` and `docs/testing.md`. change.write reads its draft edits first and keeps clear of its sections. Whichever change merges second takes the other's edits at integration.
   - **`kit-upgrade-and-release-bundle`** declares `framework.md`, `docs/`, `openspec/specs/` and `.openspec-kit/bin/` broadly. Its actual edits to `framework.md`, `docs/testing.md` and `check-framework.mjs` are merged at integration.
   - **Idea action-framework** keeps the card rewrite ("Leaner cards and delegation"), which later takes these hooks once.

Specification impact: test-suite-contract

Files and state it may change:

- `.openspec-kit/framework.md`: the rule, the three card hooks, and the rule index or trace entries the kit requires;
- `.openspec-kit/trace/table/rules.md` if the rule table lists rules;
- `.openspec-kit/bin/lib/readiness.mjs` and `.openspec-kit/bin/check-actions.mjs`;
- `.openspec-kit/bin/check-limits.json` and `.openspec-kit/docs/card-weight.md`, only if card weight needs it;
- `docs/testing.md`;
- `openspec/specs/test-suite-contract/` through the delta;
- this change's folder.

Documentation result:

- `framework.md` carries the standard.
- `docs/testing.md` states this repository's level and numbers, with the contract section pointing to the rule.
- A follow-up in dagster-etl's repository asks it to repoint its links on upgrade.

## Tests

The plan names this change's tests. Expected:

- **Claim tests:**
  - in `.openspec-kit/bin/check-actions.mjs`, beside the Execution direction cases for plan readiness: a plan whose `tasks.md` has no `## Tests` section is refused, and an empty one is refused. "None" with a reason passes, and so does a filled section. These are medium tests (temporary repository). They are written in their own task before the readiness code, and shown failing on the current code first.
  - The card hooks are covered by `check-framework.mjs`'s existing card checks and card weight limits.
- **Expected to be flagged:** none. The new groups join an existing checker, and its declared limits must still hold.
- **Selection:** the changed-files run of the checks (`check-all.mjs --changed`) selects check-actions and check-framework.
- **Suite budgets:** no limit is raised, except card weight if measured as needed. That would be an owner decision at plan review.
- **Live check:**
  - one Sonnet 5.5 planner run writes a plan's Tests section from the rule, for a small sample change;
  - capped at $5;
  - run only on the owner's yes at the time, with count, model and cost stated.
- **Cost review at delivery:** the added check time, measured.

## Execution direction

The owner (change ledger entry 8): "Fable shoukd be the reviewer ." then "Yes, we can do a live check and I wonder can we use the change decision point tests apparatus for that?" then "Appprve" (to: no Fable plan review, the second Fable wording pass on changed sentences, plain-session live check of two cases at Sonnet 5.5 medium within $5, a follow-up for decision-point-tests, and the paraphrase of the Fable direction as the owner's words). This session, 2026-12-03.

Owner's words: "Approve ." (this change's origin entry), approving the proposal as presented, including the models below. The owner earlier directed, in this planner session, that Fable 5.2 medium writes and edits the standard's final wording, with its judgment kept to the minimum. The owner confirmed this wording as theirs ("Appprve", change ledger entry 8).

Orchestration:

- **Planning** (change.write): Opus 5.5, in this planner session.
- **Final wording:** one fresh session on `claude-bridge/claude-fable-5-2` with medium thinking, run once at the end of change.write. At most one more pass is allowed, only if the plan review changes the wording. The plan review changed it (change ledger entry 8), so a second pass runs on the new and changed sentences only.
  - It receives the planner's draft, a brief of principles, and the list of touched rules, card lines and spec passages, all read-only.
  - It returns the final wording and any overlaps or conflicts it finds. It makes no design decisions.
  - No other Fable use without the owner's approval.
- **Plan review:** isolated, Opus 5.5 medium; the correction is reviewed in context. No Fable plan review.
- **Execution:** Sonnet 5.5 medium.
- **Delivery review:** Opus 5.5 medium.
- **Live check** (task 3.1): two plain sessions started with `osgk session start`, one run each, on Sonnet 5.5 medium, within $5 in total: a planner writing a Tests section and a reviewer checking one. Not decision-point-tests' runner; follow-up `2026-12-03-testing-standard-live-cases` offers the two cases to that change. The owner's yes to run it is asked with the approval of the exact text, before execution.

Executor pair: claude-bridge/claude-sonnet-5-5 medium
Review pair: claude-bridge/claude-opus-5-5 medium

If a named model is unavailable, the work stops and the owner is told. No other model is substituted.

The owner approves the exact text of the rule and the hooks after the plan review and before execution starts. Execution does not start by itself.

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

- **The rule could add card weight.** The hooks only point to the rule, and limits are raised only on measurement. A later trim is a follow-up.
- **The independent-test practice is not yet proven in a hosted project.** The rule says so, and the live check and later use will show its cost.
- **Projects may treat Start as a checklist with no benefit.** Each level states its reason and entry criteria, and nothing above Start applies without a measured trigger.
- **The plan readiness check adds a section to every plan.** "None" with a reason keeps it cheap for changes that touch no tests. The planner may name claim tests that turn out wrong once the code exists; a claim test changes only through a plan correction, so the claim stays the planner's.
- **Unit tests are not seen before delivery.** Delivery review checks them against the per-test criteria and the time limits; small-by-default and one behaviour per test keep them cheap.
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

Differences from the item text, approved at the stop:

- three levels instead of four rungs;
- no plain scope label;
- the per-language adapter becomes a section of the project's own guide.

Uncertain:

- whether card weight needs raising;
- where exactly the rule sits among the `verification.*` rules (settled in change.write);
- the exact owner words of the earlier Fable direction, which predate this session's records and are paraphrased in the Execution direction section.
