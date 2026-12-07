# Old roadmaps: what is still relevant to govkit

Read-only research. Old kit = /home/ubuntu/Dev/openspec-governance-kit (OK); dagster-etl = /home/ubuntu/Dev/dagster-etl (DE); govkit = /home/ubuntu/Dev/osgk-minimal (G).
Depth note: only the three named roadmaps and the dagster-etl test roadmap were read in depth. The other eight were read at headline and status level.

## A. The old roadmaps, one by one

OK/roadmaps/README.md (24 lines): archive only; strategy now lives as ideas on the `ideas` branch.

- **openspec-governance-kit-v1** (2026-08-11). Purpose: first usable kit release. Done, items 1–11 (roadmap.md:161–578). Nothing unfinished. Not relevant to govkit.
- **evidence-driven-experimentation** (2026-08-24). Purpose: pick experiments only when value earns the effort, and run them on qualified, failure-resilient evidence. The roadmap and review files are there; I did not record its per-item state. Relevant only through the live-check and "comparison experiment" boundary (see action-framework item 13 below). Treat state as not checked.
- **authenticated-private-release-lifecycle** (2026-09-02). Purpose: private release and install without a source checkout. Done, items 1–2 (…-roadmap.md:65,101). Not relevant to testing or code standards. Release work is covered by govkit's distribution capability.
- **deterministic-governance-action-packets** (2026-09-12). Purpose: prepare for the CLI experiment. Partly: items 1–7 done, including item 6 "proportionate testing and evidence" (roadmap.md:112). Item 8 was never built and was superseded (roadmap.md:5, 141–143). Item 6's rules were later dropped when the old standard was removed at cutover.
- **openspec-and-governed-workflows** (2026-10-16). Purpose: adopt a newer OpenSpec and plan smaller changes. Done, items 1–5 (roadmap.md:14–58). Item 4 ("small verifiable changes") is the ancestor of the change-size idea. Otherwise not relevant.
- **direct-integration-and-clean-branches** (2026-10-21). Purpose: merge without pull requests and leave no stray branches. Done, items 1–5; closed as completed (roadmap.md:3). Govkit already does the direct-merge idea.
- **cli-agent-actions** (2026-10-28). Purpose: bounded agent actions to cut supervision cost. Superseded, not completed (roadmap.md:5). Its leftovers moved to action-framework. One loose end: the "native session reader / behaviour evidence" capability was only partly delivered, as live-check rules (roadmap.md:9–11).
- **action-framework-conversion** (2026-11-30). Purpose: design the action framework. Done (closing-note.md:3–7). Handed on AD125 (an open question) and domain packs. Both are design topics, not testing or code standards.
- **action-framework** (2026-11-30). Purpose: build the runtime and cut over. Delivered up to the cutover. Not started: L (live-test rules and tooling, roadmap.md:420), O1 (mechanical command ergonomics, :509), O2 (outcome-driven planning, :607), O3 (choosing model and reasoning level, :687), H (move projects from v1, :730) and V (first v2 release, :749). All moved to the ideas `action-framework` and `model-and-context` (closing-note.md:23). The idea's version 20 is the live sequence: items 18, 14, 15, 16, 17, 13 and 11 remain (OK/ideas/action-framework/idea.md:2260–2385). The ones relevant here:
  - **13 Live-check routing and method** (idea.md:2344). Govkit's `live-check.md` is this item, "not yet tried".
  - **14 Placement guide**, **16 Fewer correction loops and a review audit**, **11 Leaner cards**. These are about kit text, not project standards.
  - Item 11 depends on "coding-and-testing-standards' items 1 and 3" (idea.md:2380).
- **owner-configured-models-toward-automated-lifecycle-handoffs** (2026-11-30). Purpose: configurable models and automated handoffs. Cut (closing-note.md, "replaced with choosing the model and reasoning level"). Delivered: A (memory-aware admission), B (return work to the planner), 1 (configurable model selection), and 2a–2c, 3a–3d and 4. Never started: 5 escalation ladder and inbox, 6 Pi-native sessions, 7 session graph and control panel, 8 isolated-review tuning. Govkit's model-selection capability and `govkit models` carry the delivered part. Open govkit follow-up "Model selection at host, project and change level, as the old kit had" is the remaining gap.
- **test-suite-standards** (2026-11-30). Cut by the owner "with new coding and testing standards ideas to come after cutover" (closing-note.md:3–10). See B.

## B. Testing standards

### B1. Old kit roadmap test-suite-standards (OK/roadmaps/archive/2026-11-30-test-suite-standards/)
- **Built and delivered:** test rules (item 1), test audit (2), paused tests fixed (3a, 3a2, 3b, 3c, 3e, 3f, 3g), one test run at a time per host with a shared host lock, one full run per change, test contract as guidance and a timeout ceiling (4a/4b), report-only CI on main (5a). Source: closing-note.md.
- **Not done:** 5b (lifecycle uses CI results), the budget command, plan-template fields, review checks, seven host-lock ideas, CPU-time limits (closing-note.md; roadmap.md 567 lines).

### B2. dagster-etl roadmap (DE/roadmaps/test-suite-standards/, roadmap.md 1224 lines, evidence.md 211, review.md 1463, history.md 1162)
- **Status line:** "Proposed — owner-approved strategy", last revised 2026-11-30 (roadmap.md:3).
- **Outcome wanted:** every test has a size with an enforced limit; the everyday check takes at most 5 minutes; failures only when the change broke something; large tests run in a scheduled slow lane; paused tests return only when fixed or deleted.
- **Done** (status lines, roadmap.md:474–870): items 1, 2, 3a, 3b, 3c, 5, 6, 7, 8, 10, 11, 12, 13, 14a, 16, 17, 18, 20, 21, 24, 25.
- **Not done:**
  - Item 9, Windows and slow-lane CI (:732, proposed).
  - Item 15, parallel check (:616, conditional).
  - Item 19, test guidance and planning configuration (:777, proposed).
  - Item 22, keep more tests small (:808, proposed).
  - Item 23, etl-workbench suite (:839, candidate).
  - Item 14b was moved elsewhere (:572).
  - Item 26 was dropped (:878).

### B3. What came after the cutover: coding-and-testing-standards idea (OK/ideas/coding-and-testing-standards/idea.md 342 lines, ledger.md 188, research.md 1087)
- Sequence version 4 has four items (idea.md:283–323):
  1. Testing standard and ladder.
  2. The kit's own checks within limits.
  3. Code design standard.
  4. Refactoring path.
- **Item 1** became change `testing-standard`, archived 2026-12-03. It produced the rule `verification.testing-standard` and the project template `testing-guide.md`.
- **Item 2** was delivered as change `kit-checks-within-limits` (ledger.md:119–150).
- **Items 3 and 4 were never started.** The idea notes done item 6, coverage tooling, "has no item for now".
- Evidence behind it: of 352 classified review findings, test problems were 14% and code size or opacity 13% (idea.md:89).

### B4. What govkit carries today (G = /home/ubuntu/Dev/osgk-minimal)
- `govkit/standards/testing.md` (42 lines). Line 1–8 says it is "carried over whole from the old kit's rule … not yet distilled". It covers who runs what and when, tests earn their cost, what the owner decides, one behaviour small by default, large tests, and the plan's tests against the executor's.
- `govkit/standards/testing-guide.md` (33 lines). The project template, with levels Every level / Growing / Large and sections for sizes, lanes, budgets and timeouts, time target, failure reporting, limits list, quarantine, tests by changed path, slow-lane record and cost review.
- `govkit/standards/live-check.md` (21 lines). Old item 13 as a standard, "not yet tried".
- `govkit/standards/documentation.md` (38 lines).
- Code that enforces any of it: `deliver.mjs` `deliverCheck` (120 s default), `check-lock.mjs`, `measure.mjs`, and the plan's Tests section in `plan.mjs`.

## C. Code standards

- **Old kit:** none in force. Item 3 "Code design standard" of the idea was planned but never built (idea.md:304–312). Planned content: clear ownership of state, simple replaceable interfaces, size and complexity as review triggers (not hard limits), a change-size convention of about 100 lines or fewer than 10 files, and listing hidden coupling before work starts.
- **dagster-etl:** has a project-specific code rule file, DE/.agents/rules/code.md (lazy frames, component pattern, annotations, config-driven paths, performance). This is a project rule, not a kit standard. It shows what a hosted project's own standard looks like.
- **Govkit:** nothing. A search of capabilities, standards, rules, cards and PLAN.md for "refactor", "code design" and "code standard" found no hit. No open follow-up mentions a code standard or refactoring either.

## D. Refactoring existing tests and code to meet a standard

- **Old kit plan (never built):** item 4 "Refactoring path" (idea.md:314–322). A detector measures code against the standards and proposes capped targets. A refactoring variant of a normal change uses a planner, worker and review. Safety steps: pin behaviour with tests first, pick the change shape by what changes, small green steps, revert and report a failing step, codemods for mechanical edits, an external stop. The first target was the kit's own big check files: check-actions.mjs ~2,600 lines, check-session.mjs ~2,250, check-complete.mjs ~2,130. Those files are gone with the old kit, so the target needs choosing again.
- **dagster-etl did the test version by hand:** audit tests (item 2), test-by-test review (14a), readmit paused tests that fit (3a), selection and coverage decisions, enforced sizes (21), and "keep more tests small" (22, still proposed). Its history.md and review.md hold the method.
- **Govkit:** nothing. The only nearby open follow-up is "Execution is slow because the tests a task's proof runs take too long; the kit's tests need looking at" (follow-up 20261204).

## E. Gaps and what still matters for govkit
1. **Code design standard (old item 3).** Not in govkit. It needs the owner's decision on whether to carry it over.
2. **Refactoring path (old item 4).** Not in govkit. Owner-approved in the old idea; its design is in the idea's research (research.md) and sequence v4.
3. **Testing standard is a verbatim copy.** `testing.md` says "not yet distilled" (lines 1–8). The old kit's measurements are in `OK/openspec/changes/archive/2026-12-03-testing-standard/evidence/measures.md`.
4. **Live check never tried.** Unproven; govkit's own rule says to skip what is unproven.
5. **Open follow-ups that touch testing:**
   - execute card and testing standard disagree on who may change a planned test (20261205);
   - the delivery check records only the tail of a failing check (20261206);
   - the slow lane runs apart from the loop on the home laptop through remote-test (20261206);
   - a handed worker commits nothing, so tests cannot be committed before the code (20261204);
   - slow execution because tests are slow (20261204).
6. **Unmigrated test-suite roadmap leftovers** that could still matter: CI results used by the lifecycle (5b), budget command, plan-template test fields, CPU-time limits, and dagster-etl items 9, 19, 22, 23.

## Five-line summary
1. Eleven old roadmaps are archived; only test-suite-standards, action-framework and owner-configured-models were cut or left unfinished in ways that matter here.
2. The old testing standard was delivered after the roadmaps (change testing-standard, 2026-12-03) and govkit carries it verbatim in `testing.md`, undistilled.
3. The code design standard and the refactoring path were approved in the old idea (items 3 and 4) but never started; govkit has neither.
4. dagster-etl's own test roadmap is mostly done; items 9, 19, 22 and 23 are open, and its project code rule (`.agents/rules/code.md`) is the only code standard in use.
5. Not examined in depth: evidence-driven-experimentation's per-item state and the eight older roadmaps beyond their status lines.
